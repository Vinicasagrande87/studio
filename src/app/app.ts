import { Component, computed, inject, signal, viewChild } from '@angular/core';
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
import { addIcons } from 'ionicons';
import {
  addOutline,
  arrowDown,
  arrowForward,
  arrowUp,
  bagHandleOutline,
  callOutline,
  checkmarkCircle,
  flashOutline,
  heartOutline,
  homeOutline,
  imageOutline,
  leafOutline,
  locationOutline,
  logOutOutline,
  logoInstagram,
  logoWhatsapp,
  openOutline,
  personOutline,
  shieldCheckmarkOutline,
  sparklesOutline,
  starOutline,
  timeOutline,
  trashOutline,
} from 'ionicons/icons';
import { Conteudo } from './services/conteudo';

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

  protected readonly links = [
    { titulo: 'Início', rota: '/home', icone: 'home-outline' },
    { titulo: 'Procedimentos', rota: '/procedimentos', icone: 'sparkles-outline' },
    { titulo: 'Produtos', rota: '/produtos', icone: 'bag-handle-outline' },
    { titulo: 'Localização', rota: '/localizacao', icone: 'location-outline' },
  ];

  protected readonly contato = this.conteudo.contato;
  protected readonly paginas = this.conteudo.paginas;
  protected readonly whatsapp = computed(() => this.conteudo.linkWhatsapp());
  protected readonly ano = new Date().getFullYear();

  /** No /admin o cabeçalho, rodapé e botão do WhatsApp do site ficam escondidos. */
  protected readonly emAdmin = signal(false);

  private readonly conteudoPagina = viewChild(IonContent);

  constructor() {
    addIcons({
      addOutline,
      arrowDown,
      arrowForward,
      arrowUp,
      bagHandleOutline,
      callOutline,
      checkmarkCircle,
      flashOutline,
      heartOutline,
      homeOutline,
      imageOutline,
      leafOutline,
      locationOutline,
      logOutOutline,
      logoInstagram,
      logoWhatsapp,
      openOutline,
      personOutline,
      shieldCheckmarkOutline,
      sparklesOutline,
      starOutline,
      timeOutline,
      trashOutline,
    });

    inject(Router)
      .events.pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        this.emAdmin.set(e.urlAfterRedirects.startsWith('/admin'));
        // Ao trocar de página, volta para o topo (exceto quando o link aponta para uma seção)
        if (!e.urlAfterRedirects.includes('#')) {
          this.conteudoPagina()?.scrollToTop(0);
        }
      });
  }
}
