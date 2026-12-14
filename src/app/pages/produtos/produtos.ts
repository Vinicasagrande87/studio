import { Component, computed, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { Conteudo } from '../../services/conteudo';
import { Destaque } from '../../shared/destaque';

@Component({
  selector: 'app-produtos',
  imports: [IonIcon, Destaque],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  private readonly conteudo = inject(Conteudo);

  protected readonly paginas = this.conteudo.paginas;
  protected readonly whatsapp = computed(() =>
    this.conteudo.linkWhatsapp('Olá, Dai! Vim pelo site e gostaria de saber sobre os produtos disponíveis.'),
  );
}
