import { Component, computed, inject, signal, viewChild, viewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { Auth } from '../../services/auth';
import { Conteudo } from '../../services/conteudo';
import { CampanhasEditor } from '../editores/campanhas-editor';
import { ContatoEditor } from '../editores/contato-editor';
import { HomeEditor } from '../editores/home-editor';
import { CampoLista, ListaEditor } from '../editores/lista-editor';
import { ProcedimentosEditor } from '../editores/procedimentos-editor';
import { SecoesEditor } from '../editores/secoes-editor';
import { SeoEditor } from '../editores/seo-editor';

type Aba = 'home' | 'secoes' | 'campanhas' | 'procedimentos' | 'fatores' | 'perguntas' | 'contato' | 'seo';

@Component({
  selector: 'app-painel',
  imports: [IonIcon, HomeEditor, CampanhasEditor, ProcedimentosEditor, ListaEditor, ContatoEditor, SecoesEditor, SeoEditor],
  templateUrl: './painel.html',
  styleUrl: './painel.css',
  host: { '(window:beforeunload)': 'aoFecharPagina($event)' },
})
export class Painel {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly conteudo = inject(Conteudo);

  /** Os editores só aparecem com o conteúdo real do banco: salvar o padrão apagaria as edições. */
  protected readonly estado = signal<'carregando' | 'pronto' | 'erro'>('carregando');

  private readonly homeEditor = viewChild(HomeEditor);
  private readonly secoesEditor = viewChild(SecoesEditor);
  private readonly campanhasEditor = viewChild(CampanhasEditor);
  private readonly procedimentosEditor = viewChild(ProcedimentosEditor);
  private readonly listaEditores = viewChildren(ListaEditor);
  private readonly contatoEditor = viewChild(ContatoEditor);
  private readonly seoEditor = viewChild(SeoEditor);
  private saindo = false;

  protected readonly email = computed(() => this.auth.sessao()?.user.email ?? '');
  protected readonly aba = signal<Aba>('home');

  protected readonly abas: { id: Aba; titulo: string }[] = [
    { id: 'home', titulo: 'Página inicial' },
    { id: 'secoes', titulo: 'Seções' },
    { id: 'campanhas', titulo: 'Campanhas' },
    { id: 'procedimentos', titulo: 'Procedimentos' },
    { id: 'fatores', titulo: '7 fatores' },
    { id: 'perguntas', titulo: 'Perguntas' },
    { id: 'contato', titulo: 'Contato e páginas' },
    { id: 'seo', titulo: 'Google e WhatsApp' },
  ];

  protected readonly camposFatores: CampoLista[] = [
    { chave: 'titulo', rotulo: 'Fator', tipo: 'texto' },
    { chave: 'texto', rotulo: 'Explicação', tipo: 'area' },
  ];

  protected readonly camposPerguntas: CampoLista[] = [
    { chave: 'pergunta', rotulo: 'Pergunta', tipo: 'texto' },
    { chave: 'resposta', rotulo: 'Resposta', tipo: 'area' },
  ];

  constructor() {
    void this.carregar();
  }

  protected async carregar(): Promise<void> {
    this.estado.set('carregando');
    this.estado.set((await this.conteudo.carregar()) ? 'pronto' : 'erro');
  }

  private temAlteracoes(): boolean {
    return [
      this.homeEditor(),
      this.secoesEditor(),
      this.campanhasEditor(),
      this.procedimentosEditor(),
      ...this.listaEditores(),
      this.contatoEditor(),
      this.seoEditor(),
    ].some((editor) => editor?.alterado());
  }

  /** Pergunta antes de sair do painel com edições não salvas. */
  podeSair(): boolean {
    return (
      this.saindo ||
      !this.temAlteracoes() ||
      confirm('Existem alterações que não foram salvas. Sair mesmo assim?')
    );
  }

  protected aoFecharPagina(evento: BeforeUnloadEvent): void {
    if (this.temAlteracoes()) evento.preventDefault();
  }

  protected async sair(): Promise<void> {
    if (!this.podeSair()) return;
    this.saindo = true;
    await this.auth.sair();
    await this.router.navigateByUrl('/admin/login');
  }
}
