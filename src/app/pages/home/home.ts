import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { Conteudo } from '../../services/conteudo';
import { Destaque } from '../../shared/destaque';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, IonIcon, Reveal, Destaque],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly conteudo = inject(Conteudo);

  protected readonly home = this.conteudo.home;
  protected readonly contato = this.conteudo.contato;
  protected readonly procedimentos = this.conteudo.procedimentos;
  protected readonly fatores = this.conteudo.fatores;

  protected readonly whatsapp = computed(() => this.conteudo.linkWhatsapp());
  protected readonly whatsappTatuagem = computed(() =>
    this.conteudo.linkWhatsapp(
      // Pelo nome, e não pela posição: a ordem dos procedimentos pode mudar no painel
      this.procedimentos().find((p) => /tatuagem/i.test(p.titulo))?.mensagem,
    ),
  );
}
