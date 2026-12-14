import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { mensagemDeErro } from '../util';

/** Página aberta pelo link do e-mail "esqueci minha senha". */
@Component({
  selector: 'app-nova-senha',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="fundo">
      <div class="cartao">
        <img src="logo-studio.png" alt="" class="logo">
        <h1>Nova <em>senha</em></h1>

        @if (auth.sessao()) {
          <form (ngSubmit)="salvar()">
            <div class="campo">
              <label for="senha">Nova senha</label>
              <input id="senha" name="senha" type="password" autocomplete="new-password" required [(ngModel)]="senha">
              <small>Mínimo de 8 caracteres.</small>
            </div>
            <div class="campo">
              <label for="confirmacao">Repita a nova senha</label>
              <input id="confirmacao" name="confirmacao" type="password" autocomplete="new-password" required [(ngModel)]="confirmacao">
            </div>

            @if (erro()) {
              <p class="erro-texto">{{ erro() }}</p>
            }

            <button class="btn btn-vinho btn-bloco" type="submit" [disabled]="carregando()">
              {{ carregando() ? 'Salvando...' : 'Salvar nova senha' }}
            </button>
          </form>
        } @else {
          <p>Este link é inválido ou expirou. Peça um novo na tela de login.</p>
          <a class="btn btn-vinho" routerLink="/admin/login">Ir para o login</a>
        }
      </div>
    </div>
  `,
  styleUrl: '../login/login.css',
})
export class NovaSenha {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected senha = '';
  protected confirmacao = '';
  protected readonly carregando = signal(false);
  protected readonly erro = signal('');

  protected async salvar(): Promise<void> {
    this.erro.set('');
    if (this.senha.length < 8) {
      this.erro.set('A senha precisa ter pelo menos 8 caracteres.');
      return;
    }
    if (this.senha !== this.confirmacao) {
      this.erro.set('As senhas não são iguais.');
      return;
    }

    this.carregando.set(true);
    try {
      await this.auth.trocarSenha(this.senha);
      await this.router.navigateByUrl('/admin');
    } catch (e) {
      this.erro.set(mensagemDeErro(e));
    } finally {
      this.carregando.set(false);
    }
  }
}
