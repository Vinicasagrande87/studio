import { Injectable, PLATFORM_ID, TransferState, inject, makeStateKey, signal } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { Campanha, ConteudoHome, ConteudoSeo, Contato, Fator, Paginas, Pergunta, Procedimento, Secoes } from '../data/modelos';
import {
  CAMPANHAS_PADRAO,
  CONTATO_PADRAO,
  FATORES_PADRAO,
  HOME_PADRAO,
  PAGINAS_PADRAO,
  PERGUNTAS_PADRAO,
  PROCEDIMENTOS_PADRAO,
  SECOES_PADRAO,
  SEO_PADRAO,
} from '../data/padrao';
import { supabase } from '../shared/supabase';

interface ConteudoTransferido {
  home: ConteudoHome;
  contato: Contato;
  paginas: Paginas;
  secoes: Secoes;
  seo: ConteudoSeo;
  procedimentos: Procedimento[];
  perguntas: Pergunta[];
  fatores: Fator[];
  campanhas: Campanha[];
}

const CHAVE_CONTEUDO = makeStateKey<ConteudoTransferido>('conteudo');

export const COLUNAS_CAMPANHA = '*, campanha_procedimentos(procedimento_id)';

type LinhaCampanha = Omit<Campanha, 'procedimentos'> & {
  ordem: number;
  campanha_procedimentos: { procedimento_id: string }[];
};

export function lerCampanha({ campanha_procedimentos, ordem: _ordem, ...campanha }: LinhaCampanha): Campanha {
  return { ...campanha, procedimentos: campanha_procedimentos.map((l) => l.procedimento_id) };
}

/** Data de hoje (AAAA-MM-DD) no horário de Brasília, qualquer que seja o fuso do servidor. */
export function hojeEmBrasilia(agora = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(agora);
}

/** Conteúdo do site, carregado do Supabase (com o padrão como reserva). */
@Injectable({ providedIn: 'root' })
export class Conteudo {
  private readonly transferencia = inject(TransferState);
  private readonly noServidor = isPlatformServer(inject(PLATFORM_ID));

  readonly home = signal<ConteudoHome>(HOME_PADRAO);
  readonly contato = signal<Contato>(CONTATO_PADRAO);
  readonly paginas = signal<Paginas>(PAGINAS_PADRAO);
  readonly secoes = signal<Secoes>(SECOES_PADRAO);
  readonly seo = signal<ConteudoSeo>(SEO_PADRAO);
  readonly procedimentos = signal<Procedimento[]>(PROCEDIMENTOS_PADRAO);
  readonly perguntas = signal<Pergunta[]>(PERGUNTAS_PADRAO);
  readonly fatores = signal<Fator[]>(FATORES_PADRAO);
  /** Só as campanhas no ar hoje. */
  readonly campanhas = signal<Campanha[]>(CAMPANHAS_PADRAO);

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
      this.secoes.set(recebido.secoes);
      this.seo.set(recebido.seo);
      this.procedimentos.set(recebido.procedimentos);
      this.perguntas.set(recebido.perguntas);
      this.fatores.set(recebido.fatores);
      this.campanhas.set(recebido.campanhas);
      return;
    }

    if ((await this.carregar()) && this.noServidor) {
      this.transferencia.set(CHAVE_CONTEUDO, {
        home: this.home(),
        contato: this.contato(),
        paginas: this.paginas(),
        secoes: this.secoes(),
        seo: this.seo(),
        procedimentos: this.procedimentos(),
        perguntas: this.perguntas(),
        fatores: this.fatores(),
        campanhas: this.campanhas(),
      });
    }
  }

  /** Busca tudo no Supabase. Devolve false se alguma parte não pôde ser lida (fica o que já estava). */
  async carregar(): Promise<boolean> {
    try {
      const hoje = hojeEmBrasilia();
      const [blocos, procedimentos, perguntas, fatores, campanhas] = await Promise.all([
        supabase.from('site_conteudo').select('chave, dados'),
        supabase.from('procedimentos').select('*').order('ordem'),
        supabase.from('perguntas').select('*').order('ordem'),
        supabase.from('fatores').select('*').order('ordem'),
        supabase
          .from('campanhas')
          .select(COLUNAS_CAMPANHA)
          .eq('ativo', true)
          .lte('data_inicio', hoje)
          .gte('data_fim', hoje)
          .order('ordem'),
      ]);

      for (const bloco of blocos.data ?? []) {
        if (bloco.chave === 'home') this.home.set({ ...HOME_PADRAO, ...bloco.dados });
        if (bloco.chave === 'contato') this.contato.set({ ...CONTATO_PADRAO, ...bloco.dados });
        if (bloco.chave === 'paginas') this.paginas.set({ ...PAGINAS_PADRAO, ...bloco.dados });
        if (bloco.chave === 'secoes') this.secoes.set({ ...SECOES_PADRAO, ...bloco.dados });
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

      // Uma falha só nas campanhas não derruba o resto: o site fica sem banner e o painel continua abrindo
      this.campanhas.set((campanhas.data ?? []).map(lerCampanha));
      if (campanhas.error) console.warn('Não foi possível carregar as campanhas.', campanhas.error);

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
