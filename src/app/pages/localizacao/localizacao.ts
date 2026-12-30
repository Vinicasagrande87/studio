import { Component, computed, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { IonIcon } from '@ionic/angular';
import { ENDERECO_PADRAO } from '../../data/padrao';
import { Conteudo } from '../../services/conteudo';

@Component({
  selector: 'app-localizacao',
  imports: [IonIcon],
  templateUrl: './localizacao.html',
  styleUrl: './localizacao.css',
})
export class Localizacao {
  private readonly conteudo = inject(Conteudo);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly contato = this.conteudo.contato;
  /** O endereço preenchido no painel tem prioridade sobre o padrão. */
  protected readonly endereco = computed(() => this.contato().endereco.trim() || ENDERECO_PADRAO);
  private readonly busca = computed(() => encodeURIComponent(this.endereco().replace(/\s+/g, ' ')));

  protected readonly comoChegar = computed(
    () => `https://www.google.com/maps/dir/?api=1&destination=${this.busca()}`,
  );
  // Seguro: o domínio é fixo e o endereço vai codificado como parâmetro
  protected readonly mapa = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.google.com/maps?q=${this.busca()}&hl=pt-BR&z=16&output=embed`,
    ),
  );
}
