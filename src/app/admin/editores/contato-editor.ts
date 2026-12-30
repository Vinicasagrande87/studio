import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Contato, Paginas } from '../../data/modelos';
import { Admin } from '../../services/admin';
import { Conteudo } from '../../services/conteudo';
import { mensagemDeErro } from '../util';

@Component({
  selector: 'app-contato-editor',
  imports: [FormsModule],
  template: `
    <section class="admin-cartao">
      <h2>Contato</h2>
      <p class="ajuda">Usado nos botões de WhatsApp, no menu e no rodapé de todas as páginas.</p>

      <div class="campos-2">
        <div class="campo">
          <label>WhatsApp</label>
          <input [(ngModel)]="whatsappCampo" inputmode="tel" placeholder="(51) 99999-9999">
          <small>Com DDD. Pode digitar do jeito que quiser, com ou sem traço e parênteses.</small>
        </div>
        <div class="campo">
          <label>Instagram</label>
          <input [(ngModel)]="instagramCampo" placeholder="@seuinstagram">
          <small>Seu &#64; ou o link do perfil. Deixe vazio para esconder o Instagram do site.</small>
        </div>
      </div>

      <div class="campo">
        <label>Mensagem padrão do WhatsApp</label>
        <textarea rows="2" [(ngModel)]="contato.mensagemPadrao"></textarea>
        <small>Texto que já vem escrito quando a cliente toca em "Agendar avaliação".</small>
      </div>

      <div class="campos-2">
        <div class="campo">
          <label>Endereço</label>
          <textarea rows="3" [(ngModel)]="contato.endereco"></textarea>
          <small>Aparece no rodapé e na página Localização. Se ficar vazio, some do rodapé e a página mostra o endereço original.</small>
        </div>
        <div class="campo">
          <label>Horário de atendimento</label>
          <textarea rows="3" [(ngModel)]="contato.horario" placeholder="Seg a sex: 9h às 19h&#10;Sáb: 9h às 13h"></textarea>
          <small>Opcional. Se ficar vazio, não aparece no site.</small>
        </div>
      </div>
    </section>

    <section class="admin-cartao">
      <h2>Rodapé</h2>
      <p class="ajuda">Aparece no fim de todas as páginas, embaixo do nome do studio.</p>

      <div class="campo">
        <label>Texto do rodapé</label>
        <textarea rows="3" [(ngModel)]="paginas.rodapeTexto"></textarea>
        <small>Se ficar vazio, não aparece no site.</small>
      </div>
    </section>

    <section class="admin-cartao">
      <h2>Outras páginas</h2>
      <p class="ajuda">Use *asteriscos* nos títulos para o destaque em itálico.</p>

      <div class="campo">
        <label>Página Procedimentos: título</label>
        <input [(ngModel)]="paginas.procedimentosTitulo">
      </div>
      <div class="campo">
        <label>Página Procedimentos: texto</label>
        <textarea rows="2" [(ngModel)]="paginas.procedimentosTexto"></textarea>
      </div>
      <div class="campo">
        <label>Página Produtos: título</label>
        <input [(ngModel)]="paginas.produtosTitulo">
      </div>
      <div class="campo">
        <label>Página Produtos: texto</label>
        <textarea rows="3" [(ngModel)]="paginas.produtosTexto"></textarea>
      </div>
    </section>

    <div class="barra-salvar">
      <button class="btn btn-vinho" type="button" [disabled]="salvando()" (click)="salvar()">
        {{ salvando() ? 'Salvando...' : 'Salvar contato e páginas' }}
      </button>
    </div>
  `,
})
export class ContatoEditor {
  private readonly conteudo = inject(Conteudo);
  private readonly admin = inject(Admin);

  protected readonly salvando = signal(false);
  protected contato: Contato = structuredClone(this.conteudo.contato());
  protected paginas: Paginas = structuredClone(this.conteudo.paginas());
  protected whatsappCampo = this.contato.whatsappExibicao || this.contato.whatsapp;
  protected instagramCampo = this.contato.instagramUsuario;
  private salvo = this.estado();

  /** Há edições que ainda não foram salvas? */
  alterado(): boolean {
    return this.estado() !== this.salvo;
  }

  private estado(): string {
    return JSON.stringify([this.contato, this.paginas, this.whatsappCampo, this.instagramCampo]);
  }

  protected async salvar(): Promise<void> {
    const whatsapp = normalizarWhatsapp(this.whatsappCampo);
    if (!whatsapp) {
      await this.admin.avisar('Confira o WhatsApp: digite o DDD e o número, por exemplo (51) 99999-9999.', 'erro');
      return;
    }
    const instagram = normalizarInstagram(this.instagramCampo);

    this.salvando.set(true);
    try {
      await this.admin.salvarBloco('contato', {
        ...this.contato,
        whatsapp: whatsapp.numero,
        whatsappExibicao: whatsapp.exibicao,
        instagramUsuario: instagram.usuario,
        instagramUrl: instagram.url,
      });
      this.whatsappCampo = whatsapp.exibicao;
      this.instagramCampo = instagram.usuario;
      await this.admin.salvarBloco('paginas', this.paginas);
      this.salvo = this.estado();
      await this.admin.avisar('Contato e páginas salvos!');
    } catch (e) {
      await this.admin.avisar(mensagemDeErro(e), 'erro');
    } finally {
      this.salvando.set(false);
    }
  }
}

/** Aceita "(51) 99999-9999", "51999999999" ou "+55 51 99999-9999". */
export function normalizarWhatsapp(entrada: string): { numero: string; exibicao: string } | null {
  let digitos = entrada.replace(/\D/g, '');
  if (digitos.length === 10 || digitos.length === 11) digitos = `55${digitos}`;
  if (!digitos.startsWith('55') || (digitos.length !== 12 && digitos.length !== 13)) return null;

  const ddd = digitos.slice(2, 4);
  const resto = digitos.slice(4);
  const corte = resto.length === 9 ? 5 : 4;
  return { numero: digitos, exibicao: `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}` };
}

/** Aceita "@perfil", "perfil" ou o link do Instagram, com ou sem https://. */
export function normalizarInstagram(entrada: string): { usuario: string; url: string } {
  const perfil = entrada
    .trim()
    .replace(/^(https?:\/\/)?(www\.|m\.)?instagram\.com(\/|$)/i, '')
    .replace(/[/?#].*$/, '')
    .replace(/^@/, '');
  if (!perfil) return { usuario: '', url: '' };
  return { usuario: `@${perfil}`, url: `https://www.instagram.com/${perfil}/` };
}
