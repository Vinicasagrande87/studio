import { Component, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { inject } from '@angular/core';
import { filter } from 'rxjs';
import {
  IonApp,
  IonButtons,
  IonContent,
  IonFab,
  IonFabButton,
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
import { addIcons } from 'ionicons';
import {
  arrowForward,
  bagHandleOutline,
  callOutline,
  checkmarkCircle,
  flashOutline,
  heartOutline,
  homeOutline,
  logoInstagram,
  logoWhatsapp,
  personOutline,
  sparklesOutline,
} from 'ionicons/icons';
import {
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  WHATSAPP_EXIBICAO,
  linkWhatsapp,
} from './shared/contato';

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
    IonFab,
    IonFabButton,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly links = [
    { titulo: 'Início', rota: '/home', icone: 'home-outline' },
    { titulo: 'Procedimentos', rota: '/procedimentos', icone: 'sparkles-outline' },
    { titulo: 'Produtos', rota: '/produtos', icone: 'bag-handle-outline' },
  ];

  protected readonly whatsapp = linkWhatsapp();
  protected readonly whatsappExibicao = WHATSAPP_EXIBICAO;
  protected readonly instagram = INSTAGRAM_URL;
  protected readonly instagramUsuario = INSTAGRAM_USUARIO;
  protected readonly ano = new Date().getFullYear();

  private readonly conteudo = viewChild(IonContent);

  constructor() {
    addIcons({
      arrowForward,
      bagHandleOutline,
      callOutline,
      checkmarkCircle,
      flashOutline,
      heartOutline,
      homeOutline,
      logoInstagram,
      logoWhatsapp,
      personOutline,
      sparklesOutline,
    });

    // Ao trocar de página, volta para o topo (exceto quando o link aponta para uma seção)
    inject(Router)
      .events.pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        if (!e.urlAfterRedirects.includes('#')) {
          this.conteudo()?.scrollToTop(0);
        }
      });
  }
}
