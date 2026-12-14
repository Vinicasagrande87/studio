import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonIcon } from '@ionic/angular';
import { Procedimento } from '../../data/modelos';
import { Admin, gerarSlug } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { ImagemCampo } from '../campos/imagem-campo';
import { emLinhas, emParagrafos, mensagemDeErro, mover } from '../util';

interface ProcedimentoEditavel extends Procedimento {
  descricaoTexto: string;
  indicacoesTexto: string;
  aberto: boolean;
}

@Component({
  selector: 'app-procedimentos-editor',
  imports: [FormsModule, IonIcon, ImagemCampo],
  templateUrl: './procedimentos-editor.html',
  styleUrl: './procedimentos-editor.css',
})
export class ProcedimentosEditor {
  private readonly conteudo = inject(Conteudo);
  private readonly admin = inject(Admin);

  protected readonly salvando = signal(false);
  protected itens: ProcedimentoEditavel[] = [];
  private idsOriginais: string[] = [];

  protected readonly mover = mover;

  constructor() {
    this.recarregar();
  }

  private recarregar(): void {
    this.itens = this.conteudo.procedimentos().map((p) => ({
      ...structuredClone(p),
      descricaoTexto: p.descricao.join('\n\n'),
      indicacoesTexto: p.indicacoes.join('\n'),
      aberto: false,
    }));
    this.idsOriginais = this.itens.filter((p) => p.id).map((p) => p.id!);
  }

  protected adicionar(): void {
    this.itens.push({
      slug: '',
      titulo: '',
      resumo: '',
      descricao: [],
      indicacoes: [],
      imagem: '',
      galeria: [],
      mensagem: '',
      descricaoTexto: '',
      indicacoesTexto: '',
      aberto: true,
    });
  }

  protected remover(indice: number): void {
    const nome = this.itens[indice].titulo || 'este procedimento';
    if (confirm(`Excluir "${nome}" do site?`)) this.itens.splice(indice, 1);
  }

  protected adicionarFoto(p: ProcedimentoEditavel): void {
    p.galeria.push('');
  }

  protected removerFoto(p: ProcedimentoEditavel, indice: number): void {
    p.galeria.splice(indice, 1);
  }

  protected async salvar(): Promise<void> {
    if (this.itens.some((p) => !p.titulo.trim())) {
      await this.admin.avisar('Todo procedimento precisa de um título.', 'erro');
      return;
    }

    // Gera endereços únicos a partir do título (usados nos links "Saiba mais")
    const usados = new Set<string>();
    const linhas = this.itens.map((p) => {
      const base = gerarSlug(p.titulo) || 'procedimento';
      let slug = base;
      for (let n = 2; usados.has(slug); n++) slug = `${base}-${n}`;
      usados.add(slug);

      return {
        id: p.id,
        slug,
        titulo: p.titulo.trim(),
        resumo: p.resumo.trim(),
        descricao: emParagrafos(p.descricaoTexto),
        indicacoes: emLinhas(p.indicacoesTexto),
        imagem: p.imagem,
        galeria: p.galeria.filter(Boolean),
        mensagem: p.mensagem.trim(),
      };
    });

    this.salvando.set(true);
    try {
      await this.admin.salvarLista('procedimentos', linhas, this.idsOriginais);
      this.recarregar();
      await this.admin.avisar('Procedimentos salvos!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
