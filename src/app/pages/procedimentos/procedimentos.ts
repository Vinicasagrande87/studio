import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, PLATFORM_ID, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonAccordion, IonAccordionGroup, IonIcon, IonItem, IonLabel } from '@ionic/angular';
import { Conteudo } from '../../services/conteudo';
import { Destaque } from '../../shared/destaque';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-procedimentos',
  imports: [RouterLink, IonIcon, IonAccordionGroup, IonAccordion, IonItem, IonLabel, Reveal, Destaque],
  templateUrl: './procedimentos.html',
  styleUrl: './procedimentos.css',
})
export class Procedimentos {
  private readonly conteudo = inject(Conteudo);

  protected readonly paginas = this.conteudo.paginas;
  protected readonly perguntas = this.conteudo.perguntas;
  protected readonly procedimentos = computed(() =>
    this.conteudo.procedimentos().map((p) => ({
      ...p,
      whatsapp: this.conteudo.linkWhatsapp(p.mensagem),
    })),
  );
  protected readonly whatsapp = computed(() => this.conteudo.linkWhatsapp());

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const el = inject<ElementRef<HTMLElement>>(ElementRef);

    // Rola até o procedimento quando o link vem com #fragmento
    inject(ActivatedRoute)
      .fragment.pipe(takeUntilDestroyed())
      .subscribe((fragmento) => {
        if (!fragmento) return;
        setTimeout(() => {
          el.nativeElement
            .querySelector(`#${CSS.escape(fragmento)}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      });
  }
}
