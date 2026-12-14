import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { mensagemDeErro } from '../util';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected email = '';
  protected senha = '';
  protected readonly modo = signal<'entrar' | 'recuperar'>('entrar');
  protected readonly carregando = signal(false);
  protected readonly erro = signal('');
  protected readonly aviso = signal('');

  protected async entrar(): Promise<void> {
    this.erro.set('');
    this.carregando.set(true);
    try {
      await this.auth.entrar(this.email, this.senha);
      await this.router.navigateByUrl('/admin');
    } catch (e) {
      this.erro.set(mensagemDeErro(e));
    } finally {
      this.carregando.set(false);
    }
  }

  protected async recuperar(): Promise<void> {
    this.erro.set('');
    this.carregando.set(true);
    try {
      await this.auth.enviarRecuperacao(this.email);
      this.aviso.set('Pronto! Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.');
    } catch (e) {
      this.erro.set(mensagemDeErro(e));
    } finally {
      this.carregando.set(false);
    }
  }

  protected trocarModo(modo: 'entrar' | 'recuperar'): void {
    this.modo.set(modo);
    this.erro.set('');
    this.aviso.set('');
  }
}
