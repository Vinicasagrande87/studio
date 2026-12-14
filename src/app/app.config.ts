import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { routes } from './app.routes';
import { Conteudo } from './services/conteudo';

export const appConfig: ApplicationConfig = {
  providers: [
    provideIonicAngular({ mode: 'md' }),
    provideRouter(routes, withComponentInputBinding()),
    // Carrega textos e fotos do Supabase antes de mostrar o site (no máximo 4s de espera)
    provideAppInitializer(() => {
      const conteudo = inject(Conteudo);
      return Promise.race([conteudo.carregar(), new Promise((ok) => setTimeout(ok, 4000))]);
    }),
  ]
};
