import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { FATORES_REMOCAO, PROCEDIMENTOS } from '../../data/procedimentos';
import { INSTAGRAM_USUARIO, linkWhatsapp } from '../../shared/contato';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, IonIcon, Reveal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly procedimentos = PROCEDIMENTOS;
  protected readonly fatores = FATORES_REMOCAO;
  protected readonly instagramUsuario = INSTAGRAM_USUARIO;
  protected readonly whatsapp = linkWhatsapp();
  protected readonly whatsappTatuagem = linkWhatsapp(PROCEDIMENTOS[0].mensagem);

  protected readonly compromissos = [
    'Avaliação honesta',
    'Biossegurança em cada sessão',
    'Acompanhamento até o resultado',
  ];

  protected readonly diferenciais = [
    {
      icone: 'flash-outline',
      titulo: 'Laser de alta tecnologia',
      texto: 'Equipamento com comprimentos de onda 532 nm e 1064 nm, para tratar diferentes pigmentos.',
    },
    {
      icone: 'heart-outline',
      titulo: 'Atendimento individual',
      texto: 'Um espaço reservado e acolhedor, pensado para você se sentir à vontade.',
    },
    {
      icone: 'person-outline',
      titulo: 'Plano sob medida',
      texto: 'Cada pele e cada caso são únicos: o tratamento começa com uma avaliação.',
    },
  ];
}
