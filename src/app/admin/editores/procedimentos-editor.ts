import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonIcon } from '@ionic/angular';
import { Procedimento } from '../../data/modelos';
import { Admin, gerarSlug } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { ImagemCampo } from '../campos/imagem-campo';
import { emLinhas, emParagrafos, mensagemDeErro, mover } from '../util';

interface ProcedimentoEditavel extends Procedimento {
  id: string;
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
  protected readonly admin = inject(Admin);

  protected readonly salvando = signal(false);
  protected itens: ProcedimentoEditavel[] = [];
  /** Procedimentos que estão no banco: id → slug. */
  private originais = new Map<string, string>();
  private salvo = '';

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return this.estado() !== this.salvo;
  }

  private estado(): string {
    return JSON.stringify(this.itens.map(({ aberto: _aberto, ...resto }) => resto));
  }

  protected readonly mover = mover;

  constructor() {
    this.recarregar();
  }

  private recarregar(): void {
    this.itens = this.conteudo.procedimentos().map((p) => ({
      ...structuredClone(p),
      id: p.id ?? crypto.randomUUID(),
      descricaoTexto: p.descricao.join('\n\n'),
      indicacoesTexto: p.indicacoes.join('\n'),
      aberto: false,
    }));
    this.originais = new Map(this.itens.map((p) => [p.id, p.slug]));
    this.salvo = this.estado();
  }

  protected adicionar(): void {
    this.itens.push({
      id: crypto.randomUUID(),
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
    // Um endereço que ainda pertence a outro procedimento no banco também não pode ser usado
    const ocupado = (slug: string, id: string) =>
      usados.has(slug) || [...this.originais].some(([outro, s]) => s === slug && outro !== id);
    const linhas = this.itens.map((p) => {
      const base = gerarSlug(p.titulo) || 'procedimento';
      let slug = base;
      for (let n = 2; ocupado(slug, p.id); n++) slug = `${base}-${n}`;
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
      if (await this.admin.salvarLista('procedimentos', linhas, [...this.originais.keys()])) {
        this.recarregar();
      } else {
        this.originais = new Map(linhas.map((l) => [l.id, l.slug]));
        this.salvo = this.estado();
      }
      await this.admin.avisar('Procedimentos salvos!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
