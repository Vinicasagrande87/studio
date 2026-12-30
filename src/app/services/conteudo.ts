import { Injectable, PLATFORM_ID, TransferState, inject, makeStateKey, signal } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { ConteudoHome, ConteudoSeo, Contato, Fator, Paginas, Pergunta, Procedimento } from '../data/modelos';
import {
  CONTATO_PADRAO,
  FATORES_PADRAO,
  HOME_PADRAO,
  PAGINAS_PADRAO,
  PERGUNTAS_PADRAO,
  PROCEDIMENTOS_PADRAO,
  SEO_PADRAO,
} from '../data/padrao';
import { supabase } from '../shared/supabase';

interface ConteudoTransferido {
  home: ConteudoHome;
  contato: Contato;
  paginas: Paginas;
  seo: ConteudoSeo;
  procedimentos: Procedimento[];
  perguntas: Pergunta[];
  fatores: Fator[];
}

const CHAVE_CONTEUDO = makeStateKey<ConteudoTransferido>('conteudo');

/** Conteúdo do site, carregado do Supabase (com o padrão como reserva). */
@Injectable({ providedIn: 'root' })
export class Conteudo {
  private readonly transferencia = inject(TransferState);
  private readonly noServidor = isPlatformServer(inject(PLATFORM_ID));

  readonly home = signal<ConteudoHome>(HOME_PADRAO);
  readonly contato = signal<Contato>(CONTATO_PADRAO);
  readonly paginas = signal<Paginas>(PAGINAS_PADRAO);
  readonly seo = signal<ConteudoSeo>(SEO_PADRAO);
  readonly procedimentos = signal<Procedimento[]>(PROCEDIMENTOS_PADRAO);
  readonly perguntas = signal<Pergunta[]>(PERGUNTAS_PADRAO);
  readonly fatores = signal<Fator[]>(FATORES_PADRAO);

  /**
   * Carga inicial. O servidor busca no Supabase e manda o conteúdo junto com o HTML;
   * o navegador reaproveita e só busca de novo se o servidor não tiver conseguido.
   */
  async iniciar(): Promise<void> {
    const recebido = this.transferencia.get(CHAVE_CONTEUDO, null);
    if (recebido) {
      this.home.set(recebido.home);
      this.contato.set(recebido.contato);
      this.paginas.set(recebido.paginas);
      this.seo.set(recebido.seo);
      this.procedimentos.set(recebido.procedimentos);
      this.perguntas.set(recebido.perguntas);
      this.fatores.set(recebido.fatores);
      return;
    }

    if ((await this.carregar()) && this.noServidor) {
      this.transferencia.set(CHAVE_CONTEUDO, {
        home: this.home(),
        contato: this.contato(),
        paginas: this.paginas(),
        seo: this.seo(),
        procedimentos: this.procedimentos(),
        perguntas: this.perguntas(),
        fatores: this.fatores(),
      });
    }
  }

  /** Busca tudo no Supabase. Devolve false se alguma parte não pôde ser lida (fica o que já estava). */
  async carregar(): Promise<boolean> {
    try {
      const [blocos, procedimentos, perguntas, fatores] = await Promise.all([
        supabase.from('site_conteudo').select('chave, dados'),
        supabase.from('procedimentos').select('*').order('ordem'),
        supabase.from('perguntas').select('*').order('ordem'),
        supabase.from('fatores').select('*').order('ordem'),
      ]);

      for (const bloco of blocos.data ?? []) {
        if (bloco.chave === 'home') this.home.set({ ...HOME_PADRAO, ...bloco.dados });
        if (bloco.chave === 'contato') this.contato.set({ ...CONTATO_PADRAO, ...bloco.dados });
        if (bloco.chave === 'paginas') this.paginas.set({ ...PAGINAS_PADRAO, ...bloco.dados });
        if (bloco.chave === 'seo') {
          this.seo.set({
            ...SEO_PADRAO,
            ...bloco.dados,
            paginas: { ...SEO_PADRAO.paginas, ...bloco.dados.paginas },
          });
        }
      }
      if (procedimentos.data) this.procedimentos.set(procedimentos.data);
      if (perguntas.data) this.perguntas.set(perguntas.data);
      if (fatores.data) this.fatores.set(fatores.data);

      const erro = blocos.error ?? procedimentos.error ?? perguntas.error ?? fatores.error;
      if (erro) console.warn('Parte do conteúdo não pôde ser carregada do Supabase.', erro);
      return !erro;
    } catch (erro) {
      console.warn('Não foi possível carregar o conteúdo do Supabase; usando o padrão.', erro);
      return false;
    }
  }

  /** Link do WhatsApp com a mensagem já preenchida. */
  linkWhatsapp(mensagem?: string): string {
    const contato = this.contato();
    const numero = contato.whatsapp.replace(/\D/g, '');
    const texto = mensagem || contato.mensagemPadrao;
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  }
}
