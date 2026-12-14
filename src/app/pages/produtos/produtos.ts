import { Component } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { linkWhatsapp } from '../../shared/contato';

@Component({
  selector: 'app-produtos',
  imports: [IonIcon],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  protected readonly whatsapp = linkWhatsapp(
    'Olá, Dai! Vim pelo site e gostaria de saber sobre os produtos disponíveis.',
  );
}
