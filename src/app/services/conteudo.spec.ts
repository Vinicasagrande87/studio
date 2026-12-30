import { TestBed } from '@angular/core/testing';
import { supabase } from '../shared/supabase';
import { Conteudo, hojeEmBrasilia } from './conteudo';

describe('hojeEmBrasilia', () => {
  it('só vira o dia à meia-noite de Brasília, não à do servidor (UTC)', () => {
    expect(hojeEmBrasilia(new Date('2026-12-31T02:59:00Z'))).toBe('2026-12-30');
    expect(hojeEmBrasilia(new Date('2026-12-31T03:00:00Z'))).toBe('2026-12-31');
  });
});

describe('Conteudo.carregar', () => {
  let filtros: string[];

  /** Imita o cliente do Supabase: cada filtro é anotado e a consulta termina na resposta da tabela. */
  function simular(respostas: Record<string, { data: unknown; error: unknown }>) {
    filtros = [];
    vi.spyOn(supabase, 'from').mockImplementation(((tabela: string) => {
      const consulta: Record<string, unknown> = {
        then: (ok: (r: unknown) => void) => ok(respostas[tabela] ?? { data: [], error: null }),
      };
      for (const metodo of ['select', 'order', 'eq', 'lte', 'gte']) {
        consulta[metodo] = (coluna: string, valor: unknown) => {
          if (tabela === 'campanhas' && metodo !== 'select') filtros.push(`${metodo} ${coluna} ${valor}`);
          return consulta;
        };
      }
      return consulta;
    }) as never);
  }

  afterEach(() => vi.restoreAllMocks());

  it('pede ao banco só as campanhas ativas e dentro do período', async () => {
    simular({
      campanhas: {
        data: [{ id: 'c', titulo: 'C', ordem: 0, campanha_procedimentos: [{ procedimento_id: 'p' }] }],
        error: null,
      },
    });
    const conteudo = TestBed.inject(Conteudo);
    expect(await conteudo.carregar()).toBe(true);
    const hoje = hojeEmBrasilia();
    expect(filtros).toEqual(
      expect.arrayContaining(['eq ativo true', `lte data_inicio ${hoje}`, `gte data_fim ${hoje}`]),
    );
    expect(conteudo.campanhas()).toEqual([{ id: 'c', titulo: 'C', procedimentos: ['p'] }]);
  });

  it('continua funcionando se só as campanhas falharem', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    simular({ campanhas: { data: null, error: { message: 'tabela não existe' } } });
    const conteudo = TestBed.inject(Conteudo);
    expect(await conteudo.carregar()).toBe(true);
    expect(conteudo.campanhas()).toEqual([]);
  });
});
