import { Injectable, computed, inject, signal } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { BUCKET_IMAGENS, supabase } from '../shared/supabase';
import { Campanha } from '../data/modelos';
import { COLUNAS_CAMPANHA, Conteudo, lerCampanha } from './conteudo';

/** JPEG é usado na prévia de link, que nem todo aplicativo mostra em WebP. */
export type FormatoImagem = 'image/webp' | 'image/jpeg';
const EXTENSOES: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };

type Linha = { id: string } & Record<string, unknown>;

/** Operações de escrita usadas pelo painel /admin. */
@Injectable({ providedIn: 'root' })
export class Admin {
  private readonly conteudo = inject(Conteudo);
  private readonly toast = inject(ToastController);

  private readonly enviosEmAndamento = signal(0);
  /** Enquanto uma foto está sendo enviada não dá para salvar (gravaria a foto antiga). */
  readonly enviandoFoto = computed(() => this.enviosEmAndamento() > 0);

  /** Mostra um aviso rápido no topo da tela. */
  async avisar(mensagem: string, tipo: 'sucesso' | 'erro' = 'sucesso'): Promise<void> {
    const aviso = await this.toast.create({
      message: mensagem,
      duration: tipo === 'sucesso' ? 2500 : 5000,
      position: 'top',
      color: tipo === 'sucesso' ? 'success' : 'danger',
    });
    await aviso.present();
  }

  /** Salva um bloco de conteúdo (home, contato, paginas, secoes, seo). */
  async salvarBloco(chave: string, dados: object): Promise<void> {
    const { error } = await supabase
      .from('site_conteudo')
      .upsert({ chave, dados, atualizado_em: new Date().toISOString() });
    if (error) throw new Error(`Erro ao salvar: ${error.message}`);
    await this.conteudo.carregar();
  }

  /**
   * Salva uma lista inteira (procedimentos, perguntas, fatores) na ordem atual.
   * Grava itens novos e existentes em um único comando e só depois exclui os removidos:
   * se algo falhar, nada do que estava no banco se perde. Os itens novos já chegam com id,
   * então tentar salvar de novo não duplica nada.
   * Devolve false se salvou, mas não conseguiu reler o conteúdo.
   */
  async salvarLista(tabela: string, itens: Linha[], idsOriginais: string[]): Promise<boolean> {
    const linhas = itens.map((item, indice) => ({ ...item, ordem: indice }));
    const idsMantidos = new Set(linhas.map((l) => l.id));
    const remover = idsOriginais.filter((id) => !idsMantidos.has(id));

    if (linhas.length) {
      const { error } = await supabase.from(tabela).upsert(linhas);
      if (error) throw new Error(`Erro ao salvar: ${error.message}`);
    }

    if (remover.length) {
      const { error } = await supabase.from(tabela).delete().in('id', remover);
      if (error) throw new Error(`Erro ao excluir: ${error.message}`);
    }

    return this.conteudo.carregar();
  }

  /** Todas as campanhas, inclusive agendadas, encerradas e pausadas. */
  async listarCampanhas(): Promise<Campanha[]> {
    const { data, error } = await supabase.from('campanhas').select(COLUNAS_CAMPANHA).order('ordem');
    if (error) throw new Error(`Erro ao carregar as campanhas: ${error.message}`);
    return data.map(lerCampanha);
  }

  /**
   * Salva as campanhas e suas ligações com procedimentos. Primeiro grava tudo e só depois exclui:
   * se algo falhar no meio, nada se perde e basta salvar de novo.
   */
  async salvarCampanhas(campanhas: Campanha[], originais: Campanha[]): Promise<void> {
    const verificar = ({ error }: { error: { message: string } | null }) => {
      if (error) throw new Error(`Erro ao salvar as campanhas: ${error.message}`);
    };

    if (campanhas.length) {
      const linhas = campanhas.map(({ procedimentos: _procedimentos, ...c }, ordem) => ({ ...c, ordem }));
      verificar(await supabase.from('campanhas').upsert(linhas));
    }

    const ligacoes = campanhas.flatMap((c) =>
      c.procedimentos.map((procedimento_id) => ({ campanha_id: c.id, procedimento_id })),
    );
    if (ligacoes.length) {
      verificar(await supabase.from('campanha_procedimentos').upsert(ligacoes, { ignoreDuplicates: true }));
    }

    const atuais = new Map(campanhas.map((c) => [c.id, c]));
    for (const original of originais) {
      const desligar = original.procedimentos.filter(
        (id) => atuais.has(original.id) && !atuais.get(original.id)!.procedimentos.includes(id),
      );
      if (!desligar.length) continue;
      verificar(
        await supabase
          .from('campanha_procedimentos')
          .delete()
          .eq('campanha_id', original.id)
          .in('procedimento_id', desligar),
      );
    }

    // As ligações das campanhas excluídas somem junto (on delete cascade)
    const excluir = originais.map((c) => c.id).filter((id) => !atuais.has(id));
    if (excluir.length) verificar(await supabase.from('campanhas').delete().in('id', excluir));

    await this.conteudo.carregar();
  }

  /** Envia uma foto (reduzida para no máximo 1600px) e devolve a URL pública. */
  async enviarImagem(arquivo: File, formato: FormatoImagem = 'image/webp'): Promise<string> {
    this.enviosEmAndamento.update((n) => n + 1);
    try {
      return await this.enviar(arquivo, formato);
    } finally {
      this.enviosEmAndamento.update((n) => n - 1);
    }
  }

  private async enviar(arquivo: File, formato: FormatoImagem): Promise<string> {
    const imagem = await reduzirImagem(arquivo, formato);
    const extensao = EXTENSOES[imagem.type] ?? arquivo.name.split('.').pop() ?? 'jpg';
    const nome = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extensao}`;

    const { error } = await supabase.storage.from(BUCKET_IMAGENS).upload(nome, imagem, {
      contentType: imagem.type,
      cacheControl: '31536000',
    });
    if (error) {
      throw new Error(
        /mime|type/i.test(error.message)
          ? 'Formato não suportado. Use uma foto JPG, PNG ou WEBP.'
          : `Erro ao enviar a foto: ${error.message}`,
      );
    }
    return supabase.storage.from(BUCKET_IMAGENS).getPublicUrl(nome).data.publicUrl;
  }
}

async function reduzirImagem(arquivo: File, formato: FormatoImagem, ladoMaximo = 1600): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(arquivo);
    const escala = Math.min(1, ladoMaximo / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * escala);
    canvas.height = Math.round(bitmap.height * escala);
    const contexto = canvas.getContext('2d');
    if (contexto && formato === 'image/jpeg') {
      // JPEG não tem transparência: sem isto o fundo ficaria preto
      contexto.fillStyle = '#fff';
      contexto.fillRect(0, 0, canvas.width, canvas.height);
    }
    contexto?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, formato, 0.85));
    return blob ?? arquivo;
  } catch {
    return arquivo;
  }
}

/** Gera um identificador para URL a partir do título (ex.: "Remoção a laser" → "remocao-a-laser"). */
export function gerarSlug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
