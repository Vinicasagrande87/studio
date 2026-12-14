import { Injectable, signal } from '@angular/core';
import { ConteudoHome, Contato, Fator, Paginas, Pergunta, Procedimento } from '../data/modelos';
import {
  CONTATO_PADRAO,
  FATORES_PADRAO,
  HOME_PADRAO,
  PAGINAS_PADRAO,
  PERGUNTAS_PADRAO,
  PROCEDIMENTOS_PADRAO,
} from '../data/padrao';
import { supabase } from '../shared/supabase';

/** Conteúdo do site, carregado do Supabase (com o padrão como reserva). */
@Injectable({ providedIn: 'root' })
export class Conteudo {
  readonly home = signal<ConteudoHome>(HOME_PADRAO);
  readonly contato = signal<Contato>(CONTATO_PADRAO);
  readonly paginas = signal<Paginas>(PAGINAS_PADRAO);
  readonly procedimentos = signal<Procedimento[]>(PROCEDIMENTOS_PADRAO);
  readonly perguntas = signal<Pergunta[]>(PERGUNTAS_PADRAO);
  readonly fatores = signal<Fator[]>(FATORES_PADRAO);

  async carregar(): Promise<void> {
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
      }
      if (procedimentos.data) this.procedimentos.set(procedimentos.data);
      if (perguntas.data) this.perguntas.set(perguntas.data);
      if (fatores.data) this.fatores.set(fatores.data);
    } catch (erro) {
      console.warn('Não foi possível carregar o conteúdo do Supabase; usando o padrão.', erro);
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
