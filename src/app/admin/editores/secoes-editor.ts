import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Secoes } from '../../data/modelos';
import { Admin } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { mensagemDeErro } from '../util';

interface OpcaoSecao {
  chave: keyof Secoes;
  nome: string;
  ajuda: string;
}

@Component({
  selector: 'app-secoes-editor',
  imports: [FormsModule],
  template: `
    @for (grupo of grupos; track grupo.titulo) {
      <section class="admin-cartao">
        <h2>{{ grupo.titulo }}</h2>
        <p class="ajuda">{{ grupo.ajuda }}</p>
        @for (o of grupo.opcoes; track o.chave) {
          <label class="opcao">
            <input type="checkbox" [name]="o.chave" [(ngModel)]="form[o.chave]">
            <span>{{ o.nome }} <small>{{ o.ajuda }}</small></span>
          </label>
        }
      </section>
    }

    <div class="barra-salvar">
      <button class="btn btn-vinho" type="button" [disabled]="salvando()" (click)="salvar()">
        {{ salvando() ? 'Salvando...' : 'Salvar seções' }}
      </button>
    </div>
  `,
  styles: `
    .opcao {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 0;
      cursor: pointer;
    }

    .opcao + .opcao {
      border-top: 1px solid #ecdfd3;
    }

    .opcao input {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      margin: 2px 0 0;
      accent-color: var(--vinho);
    }

    .opcao small {
      display: block;
      color: var(--texto-suave);
    }
  `,
})
export class SecoesEditor {
  private readonly conteudo = inject(Conteudo);
  private readonly admin = inject(Admin);

  protected readonly grupos: { titulo: string; ajuda: string; opcoes: OpcaoSecao[] }[] = [
    {
      titulo: 'Páginas',
      ajuda: 'Desmarque para esconder a página. Os textos ficam guardados para quando ela voltar.',
      opcoes: [
        {
          chave: 'produtos',
          nome: 'Produtos',
          ajuda: 'Escondida, ela sai do menu, do rodapé e do Google, e o endereço mostra "Página não encontrada".',
        },
      ],
    },
    {
      titulo: 'Seções da página inicial',
      ajuda: 'Desmarque o que não quiser mostrar. Nada é apagado: é só marcar de novo.',
      opcoes: [
        { chave: 'diferenciais', nome: 'Diferenciais', ajuda: 'A faixa branca com ícones logo abaixo do topo.' },
        { chave: 'procedimentos', nome: 'Procedimentos', ajuda: 'Os cards. A página Procedimentos continua no site.' },
        { chave: 'sobre', nome: 'Sobre o studio', ajuda: 'A foto e a história do studio.' },
        { chave: 'fatores', nome: '7 fatores', ajuda: 'A seção bordô sobre remoção de tatuagem.' },
        { chave: 'resultado', nome: 'Resultado real', ajuda: 'O antes e depois em destaque.' },
        { chave: 'cta', nome: 'Chamada final', ajuda: 'A faixa escura com o botão de agendar.' },
      ],
    },
  ];

  protected readonly salvando = signal(false);
  protected form: Secoes = { ...this.conteudo.secoes() };
  private salvo = JSON.stringify(this.form);

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return JSON.stringify(this.form) !== this.salvo;
  }

  protected async salvar(): Promise<void> {
    const enviado = JSON.stringify(this.form);
    this.salvando.set(true);
    try {
      await this.admin.salvarBloco('secoes', this.form);
      this.salvo = enviado;
      await this.admin.avisar('Seções salvas!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
