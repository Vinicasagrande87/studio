import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { Auth } from '../../services/auth';
import { ContatoEditor } from '../editores/contato-editor';
import { HomeEditor } from '../editores/home-editor';
import { CampoLista, ListaEditor } from '../editores/lista-editor';
import { ProcedimentosEditor } from '../editores/procedimentos-editor';

type Aba = 'home' | 'procedimentos' | 'fatores' | 'perguntas' | 'contato';

@Component({
  selector: 'app-painel',
  imports: [IonIcon, HomeEditor, ProcedimentosEditor, ListaEditor, ContatoEditor],
  templateUrl: './painel.html',
  styleUrl: './painel.css',
})
export class Painel {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected readonly email = computed(() => this.auth.sessao()?.user.email ?? '');
  protected readonly aba = signal<Aba>('home');

  protected readonly abas: { id: Aba; titulo: string }[] = [
    { id: 'home', titulo: 'Página inicial' },
    { id: 'procedimentos', titulo: 'Procedimentos' },
    { id: 'fatores', titulo: '7 fatores' },
    { id: 'perguntas', titulo: 'Perguntas' },
    { id: 'contato', titulo: 'Contato e páginas' },
  ];

  protected readonly camposFatores: CampoLista[] = [
    { chave: 'titulo', rotulo: 'Fator', tipo: 'texto' },
    { chave: 'texto', rotulo: 'Explicação', tipo: 'area' },
  ];

  protected readonly camposPerguntas: CampoLista[] = [
    { chave: 'pergunta', rotulo: 'Pergunta', tipo: 'texto' },
    { chave: 'resposta', rotulo: 'Resposta', tipo: 'area' },
  ];

  protected async sair(): Promise<void> {
    await this.auth.sair();
    await this.router.navigateByUrl('/admin/login');
  }
}
