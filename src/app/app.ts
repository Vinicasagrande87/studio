import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import {
  IonApp,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuButton,
  IonMenuToggle,
  IonToolbar,
} from '@ionic/angular';
import { Conteudo } from './services/conteudo';
import { Seo } from './services/seo';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonMenuToggle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly conteudo = inject(Conteudo);

  private readonly todosLinks = [
    { titulo: 'Início', rota: '/home', icone: 'home-outline' },
    { titulo: 'Procedimentos', rota: '/procedimentos', icone: 'sparkles-outline' },
    { titulo: 'Produtos', rota: '/produtos', icone: 'bag-handle-outline' },
    { titulo: 'Localização', rota: '/localizacao', icone: 'location-outline' },
  ];
  /** Menu e rodapé, sem a página Produtos quando ela está escondida. */
  protected readonly links = computed(() =>
    this.todosLinks.filter((l) => l.rota !== '/produtos' || this.conteudo.secoes().produtos),
  );

  protected readonly contato = this.conteudo.contato;
  protected readonly paginas = this.conteudo.paginas;
  protected readonly whatsapp = computed(() => this.conteudo.linkWhatsapp());
  protected readonly ano = new Date().getFullYear();

  /** No /admin o cabeçalho, rodapé e botão do WhatsApp do site ficam escondidos. */
  protected readonly emAdmin = signal(false);

  private readonly conteudoPagina = viewChild(IonContent);

  constructor() {
    inject(Seo);
    const noNavegador = isPlatformBrowser(inject(PLATFORM_ID));

    inject(Router)
      .events.pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        this.emAdmin.set(e.urlAfterRedirects.startsWith('/admin'));
        // Ao trocar de página, volta para o topo (exceto quando o link aponta para uma seção)
        // e não na primeira, em que o visitante pode já ter rolado a página pronta do servidor
        if (noNavegador && e.id > 1 && !e.urlAfterRedirects.includes('#')) {
          this.conteudoPagina()?.scrollToTop(0);
        }
      });
  }
}
