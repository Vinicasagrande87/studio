import { Component, inject, input, model, signal } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { Admin, FormatoImagem } from '../../services/admin';
import { mensagemDeErro } from '../util';

/** Mostra a foto atual e permite trocar enviando um arquivo do celular ou do computador. */
@Component({
  selector: 'app-imagem-campo',
  imports: [IonIcon],
  template: `
    <div class="imagem-campo">
      @if (rotulo()) {
        <span class="rotulo">{{ rotulo() }}</span>
      }
      <div class="preview" [class.vazia]="!valor()">
        @if (valor()) {
          <img [src]="valor()" alt="">
        } @else {
          <ion-icon name="image-outline"></ion-icon>
        }
        @if (enviando()) {
          <div class="carregando">Enviando...</div>
        }
      </div>
      <label class="btn btn-contorno btn-sm trocar">
        <ion-icon name="image-outline"></ion-icon>
        {{ valor() ? 'Trocar foto' : 'Escolher foto' }}
        <input type="file" accept="image/jpeg,image/png,image/webp" (change)="escolher($event)" [disabled]="enviando()">
      </label>
      @if (erro()) {
        <small class="erro-texto">{{ erro() }}</small>
      }
    </div>
  `,
  styles: `
    .imagem-campo {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 16px;
    }
    .rotulo {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--vinho-escuro);
    }
    .preview {
      position: relative;
      width: 100%;
      max-width: 220px;
      aspect-ratio: 4 / 5;
      border-radius: 14px;
      overflow: hidden;
      background: var(--nude);
      display: grid;
      place-items: center;
      border: 1px solid #ecdfd3;
    }
    .preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .preview.vazia ion-icon {
      font-size: 2.4rem;
      color: var(--dourado);
    }
    .carregando {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(255, 255, 255, 0.8);
      color: var(--vinho);
      font-weight: 500;
      font-size: 0.85rem;
    }
    .trocar {
      align-self: flex-start;
      position: relative;
      overflow: hidden;
    }
    .trocar input {
      position: absolute;
      inset: 0;
      opacity: 0;
      cursor: pointer;
    }
  `,
})
export class ImagemCampo {
  private readonly admin = inject(Admin);

  readonly valor = model<string>('');
  readonly rotulo = input('');
  readonly formato = input<FormatoImagem>('image/webp');

  protected readonly enviando = signal(false);
  protected readonly erro = signal('');

  protected async escolher(evento: Event): Promise<void> {
    const campo = evento.target as HTMLInputElement;
    const arquivo = campo.files?.[0];
    campo.value = '';
    if (!arquivo) return;

    this.erro.set('');
    this.enviando.set(true);
    try {
      this.valor.set(await this.admin.enviarImagem(arquivo, this.formato()));
    } catch (e) {
      this.erro.set(mensagemDeErro(e));
    } finally {
      this.enviando.set(false);
    }
  }
}
