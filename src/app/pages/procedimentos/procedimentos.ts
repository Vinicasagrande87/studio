import { Component, ElementRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonAccordion, IonAccordionGroup, IonIcon, IonItem, IonLabel } from '@ionic/angular';
import { PERGUNTAS_FREQUENTES, PROCEDIMENTOS } from '../../data/procedimentos';
import { linkWhatsapp } from '../../shared/contato';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-procedimentos',
  imports: [RouterLink, IonIcon, IonAccordionGroup, IonAccordion, IonItem, IonLabel, Reveal],
  templateUrl: './procedimentos.html',
  styleUrl: './procedimentos.css',
})
export class Procedimentos {
  protected readonly procedimentos = PROCEDIMENTOS.map((p) => ({
    ...p,
    whatsapp: linkWhatsapp(p.mensagem),
  }));
  protected readonly perguntas = PERGUNTAS_FREQUENTES;
  protected readonly whatsapp = linkWhatsapp();

  constructor() {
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
