import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { routes } from './app.routes';
import { Conteudo } from './services/conteudo';
import { CONFIG_IONIC } from './shared/ionic';

export const appConfig: ApplicationConfig = {
  providers: [
    provideIonicAngular(CONFIG_IONIC),
    provideRouter(routes, withComponentInputBinding()),
    // Carrega textos e fotos do Supabase antes de mostrar o site (no máximo 4s de espera)
    provideAppInitializer(() => {
      const conteudo = inject(Conteudo);
      return Promise.race([conteudo.iniciar(), new Promise((ok) => setTimeout(ok, 4000))]);
    }),
    provideClientHydration(withEventReplay()),
  ],
};
