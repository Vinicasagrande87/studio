import { Component, RESPONSE_INIT, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-naoencontrada',
  imports: [RouterLink],
  templateUrl: './naoencontrada.html',
  styleUrl: './naoencontrada.css',
})
export class Naoencontrada {
  constructor() {
    // No servidor, garante o status 404 também nas páginas que existem mas estão escondidas no painel
    const resposta = inject(RESPONSE_INIT, { optional: true });
    if (resposta) resposta.status = 404;
  }
}
