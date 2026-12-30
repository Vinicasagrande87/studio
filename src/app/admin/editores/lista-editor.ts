import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonIcon } from '@ionic/angular';
import { Admin } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { mensagemDeErro, mover } from '../util';

export interface CampoLista {
  chave: string;
  rotulo: string;
  tipo: 'texto' | 'area';
}

type Item = Record<string, string> & { id: string };

/** Editor genérico para listas simples (perguntas frequentes e fatores). */
@Component({
  selector: 'app-lista-editor',
  imports: [FormsModule, IonIcon],
  template: `
    <section class="admin-cartao">
      <h2>{{ titulo() }}</h2>
      <p class="ajuda">{{ descricao() }}</p>

      @for (item of itens; track item; let i = $index, primeiro = $first, ultimo = $last) {
        <div class="item-lista">
          <div class="item-topo">
            <strong>{{ i + 1 }}. {{ item[campos()[0].chave] || 'Novo item' }}</strong>
            <div class="item-acoes">
              <button class="btn-icone" type="button" title="Subir" [disabled]="primeiro" (click)="mover(itens, i, -1)">
                <ion-icon name="arrow-up"></ion-icon>
              </button>
              <button class="btn-icone" type="button" title="Descer" [disabled]="ultimo" (click)="mover(itens, i, 1)">
                <ion-icon name="arrow-down"></ion-icon>
              </button>
              <button class="btn-icone perigo" type="button" title="Excluir" (click)="remover(i)">
                <ion-icon name="trash-outline"></ion-icon>
              </button>
            </div>
          </div>
          @for (campo of campos(); track campo.chave) {
            <div class="campo">
              <label>{{ campo.rotulo }}</label>
              @if (campo.tipo === 'area') {
                <textarea rows="3" [(ngModel)]="item[campo.chave]"></textarea>
              } @else {
                <input [(ngModel)]="item[campo.chave]">
              }
            </div>
          }
        </div>
      }

      <button class="btn-adicionar" type="button" (click)="adicionar()">
        <ion-icon name="add-outline"></ion-icon> {{ textoAdicionar() }}
      </button>
    </section>

    <div class="barra-salvar">
      <button class="btn btn-vinho" type="button" [disabled]="salvando()" (click)="salvar()">
        {{ salvando() ? 'Salvando...' : 'Salvar' }}
      </button>
    </div>
  `,
})
export class ListaEditor implements OnInit {
  private readonly conteudo = inject(Conteudo);
  private readonly admin = inject(Admin);

  readonly tabela = input.required<'perguntas' | 'fatores'>();
  readonly titulo = input('');
  readonly descricao = input('');
  readonly textoAdicionar = input('Adicionar');
  readonly campos = input.required<CampoLista[]>();

  protected readonly salvando = signal(false);
  protected itens: Item[] = [];
  private idsOriginais: string[] = [];
  private salvo = '';

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return JSON.stringify(this.itens) !== this.salvo;
  }

  protected readonly mover = mover;

  ngOnInit(): void {
    this.recarregar();
  }

  private recarregar(): void {
    const fonte = this.tabela() === 'perguntas' ? this.conteudo.perguntas() : this.conteudo.fatores();
    this.itens = fonte.map(({ ordem: _ordem, ...resto }) => ({ ...resto }) as Item);
    this.marcarSalvo();
  }

  private marcarSalvo(): void {
    this.idsOriginais = this.itens.map((i) => i.id);
    this.salvo = JSON.stringify(this.itens);
  }

  protected adicionar(): void {
    const novo = { id: crypto.randomUUID() } as Item;
    for (const campo of this.campos()) novo[campo.chave] = '';
    this.itens.push(novo);
  }

  protected remover(indice: number): void {
    if (confirm('Excluir este item?')) this.itens.splice(indice, 1);
  }

  protected async salvar(): Promise<void> {
    const principal = this.campos()[0].chave;
    const validos = this.itens.filter((i) => (i[principal] ?? '').trim());

    this.salvando.set(true);
    try {
      if (await this.admin.salvarLista(this.tabela(), validos, this.idsOriginais)) {
        this.recarregar();
      } else {
        this.itens = validos;
        this.marcarSalvo();
      }
      await this.admin.avisar('Alterações salvas!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
