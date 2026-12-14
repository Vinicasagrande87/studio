import { Injectable, inject } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { BUCKET_IMAGENS, supabase } from '../shared/supabase';
import { Conteudo } from './conteudo';

type Linha = { id?: string } & Record<string, unknown>;

/** Operações de escrita usadas pelo painel /admin. */
@Injectable({ providedIn: 'root' })
export class Admin {
  private readonly conteudo = inject(Conteudo);
  private readonly toast = inject(ToastController);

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

  /** Salva um bloco de conteúdo (home, contato, paginas). */
  async salvarBloco(chave: string, dados: object): Promise<void> {
    const { error } = await supabase
      .from('site_conteudo')
      .upsert({ chave, dados, atualizado_em: new Date().toISOString() });
    if (error) throw new Error(`Erro ao salvar: ${error.message}`);
    await this.conteudo.carregar();
  }

  /**
   * Salva uma lista inteira (procedimentos, perguntas, fatores) na ordem atual:
   * remove o que foi excluído, atualiza o que existe e insere o que é novo.
   */
  async salvarLista(tabela: string, itens: Linha[], idsOriginais: string[]): Promise<void> {
    const linhas = itens.map((item, indice) => ({ ...item, ordem: indice }));
    const idsMantidos = new Set(linhas.filter((l) => l.id).map((l) => l.id));
    const remover = idsOriginais.filter((id) => !idsMantidos.has(id));

    if (remover.length) {
      const { error } = await supabase.from(tabela).delete().in('id', remover);
      if (error) throw new Error(`Erro ao excluir: ${error.message}`);
    }

    const existentes = linhas.filter((l) => l.id);
    if (existentes.length) {
      const { error } = await supabase.from(tabela).upsert(existentes);
      if (error) throw new Error(`Erro ao salvar: ${error.message}`);
    }

    const novos = linhas.filter((l) => !l.id).map(({ id: _id, ...resto }) => resto);
    if (novos.length) {
      const { error } = await supabase.from(tabela).insert(novos);
      if (error) throw new Error(`Erro ao adicionar: ${error.message}`);
    }

    await this.conteudo.carregar();
  }

  /** Envia uma foto (reduzida para no máximo 1600px) e devolve a URL pública. */
  async enviarImagem(arquivo: File): Promise<string> {
    const imagem = await reduzirImagem(arquivo);
    const extensao = imagem.type === 'image/webp' ? 'webp' : (arquivo.name.split('.').pop() ?? 'jpg');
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

async function reduzirImagem(arquivo: File, ladoMaximo = 1600): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(arquivo);
    const escala = Math.min(1, ladoMaximo / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * escala);
    canvas.height = Math.round(bitmap.height * escala);
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/webp', 0.85));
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
