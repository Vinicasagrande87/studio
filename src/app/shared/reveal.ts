import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/** Faz o elemento aparecer suavemente quando entra na tela. */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class Reveal implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    // Só roda no navegador
    afterNextRender(() => this.observar());
  }

  private observar(): void {
    const elemento = this.el.nativeElement;

    if (typeof IntersectionObserver === 'undefined') {
      elemento.classList.add('visivel');
      return;
    }

    this.observer = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          elemento.classList.add('visivel');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    this.observer.observe(elemento);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
