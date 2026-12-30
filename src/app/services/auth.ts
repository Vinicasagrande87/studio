import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '@supabase/supabase-js';
import { supabase } from '../shared/supabase';

@Injectable({ providedIn: 'root' })
export class Auth {
  readonly sessao = signal<Session | null>(null);
  readonly recuperandoSenha = signal(false);
  private readonly doc = inject(DOCUMENT);
  private readonly pronto: Promise<void>;

  constructor() {
    // No servidor não há sessão para ler
    if (!isPlatformBrowser(inject(PLATFORM_ID))) {
      this.pronto = Promise.resolve();
      return;
    }

    this.pronto = supabase.auth.getSession().then(({ data }) => this.sessao.set(data.session));
    supabase.auth.onAuthStateChange((evento, sessao) => {
      this.sessao.set(sessao);
      if (evento === 'PASSWORD_RECOVERY') this.recuperandoSenha.set(true);
    });
  }

  aguardar(): Promise<void> {
    return this.pronto;
  }

  async entrar(email: string, senha: string): Promise<void> {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });
    if (error) {
      throw new Error(
        error.message === 'Invalid login credentials'
          ? 'E-mail ou senha incorretos.'
          : 'Não foi possível entrar. Tente novamente.',
      );
    }
    if (!(await this.ehAdmin())) {
      await this.sair();
      throw new Error('Este usuário não tem permissão para acessar o painel.');
    }
  }

  async ehAdmin(): Promise<boolean> {
    const { data, error } = await supabase.rpc('is_admin');
    return !error && data === true;
  }

  async sair(): Promise<void> {
    await supabase.auth.signOut();
  }

  async enviarRecuperacao(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${this.doc.location.origin}/admin/nova-senha`,
    });
    if (error) throw new Error('Não foi possível enviar o e-mail. Tente novamente em alguns minutos.');
  }

  async trocarSenha(novaSenha: string): Promise<void> {
    const { error } = await supabase.auth.updateUser({ password: novaSenha });
    if (error) throw new Error('Não foi possível alterar a senha. Peça um novo link e tente de novo.');
  }
}

/** Libera a rota só para quem está logado e é admin. */
export const adminGuard: CanActivateFn = async () => {
  const auth = inject(Auth);
  const router = inject(Router);
  await auth.aguardar();
  if (auth.sessao() && (await auth.ehAdmin())) return true;
  return router.createUrlTree(['/admin/login']);
};
