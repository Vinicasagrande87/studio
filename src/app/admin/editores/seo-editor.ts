import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConteudoSeo, PaginaSeo } from '../../data/modelos';
import { Admin } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { ImagemCampo } from '../campos/imagem-campo';
import { mensagemDeErro } from '../util';

@Component({
  selector: 'app-seo-editor',
  imports: [FormsModule, ImagemCampo],
  template: `
    <section class="admin-cartao">
      <h2>Foto da prévia do link</h2>
      <p class="ajuda">Aparece quando alguém manda o link do site no WhatsApp ou no Instagram. Prefira uma foto deitada.</p>
      <app-imagem-campo formato="image/jpeg" [(valor)]="form.imagem" />
    </section>

    @for (p of paginas; track p.chave) {
      <section class="admin-cartao">
        <h2>{{ p.nome }}</h2>
        <div class="campo">
          <label [for]="'seo-titulo-' + p.chave">Título no Google</label>
          <input [id]="'seo-titulo-' + p.chave" [(ngModel)]="form.paginas[p.chave].titulo">
          <small>{{ form.paginas[p.chave].titulo.length }} letras. O ideal é até 60.</small>
        </div>
        <div class="campo">
          <label [for]="'seo-descricao-' + p.chave">Descrição no Google</label>
          <textarea rows="3" [id]="'seo-descricao-' + p.chave" [(ngModel)]="form.paginas[p.chave].descricao"></textarea>
          <small>{{ form.paginas[p.chave].descricao.length }} letras. O ideal é até 160.</small>
        </div>
      </section>
    }

    <div class="barra-salvar">
      <button class="btn btn-vinho" type="button" [disabled]="salvando() || admin.enviandoFoto()" (click)="salvar()">
        {{ salvando() ? 'Salvando...' : admin.enviandoFoto() ? 'Enviando foto...' : 'Salvar Google e WhatsApp' }}
      </button>
    </div>
  `,
})
export class SeoEditor {
  private readonly conteudo = inject(Conteudo);
  protected readonly admin = inject(Admin);

  protected readonly paginas: { chave: PaginaSeo; nome: string }[] = [
    { chave: 'home', nome: 'Página inicial' },
    { chave: 'procedimentos', nome: 'Procedimentos' },
    { chave: 'produtos', nome: 'Produtos' },
    { chave: 'localizacao', nome: 'Localização' },
  ];

  protected readonly salvando = signal(false);
  protected form: ConteudoSeo = structuredClone(this.conteudo.seo());
  private salvo = JSON.stringify(this.form);

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return JSON.stringify(this.form) !== this.salvo;
  }

  protected async salvar(): Promise<void> {
    if (this.paginas.some((p) => !this.form.paginas[p.chave].titulo.trim())) {
      await this.admin.avisar('Toda página precisa de um título.', 'erro');
      return;
    }

    const enviado = JSON.stringify(this.form);
    this.salvando.set(true);
    try {
      await this.admin.salvarBloco('seo', this.form);
      this.salvo = enviado;
      await this.admin.avisar('Google e WhatsApp salvos!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}
