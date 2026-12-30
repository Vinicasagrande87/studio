import { TestBed } from '@angular/core/testing';
import { supabase } from '../shared/supabase';
import { Admin } from './admin';
import { Conteudo } from './conteudo';

describe('Admin.salvarLista', () => {
  let chamadas: string[];
  let erroAoGravar: { message: string } | null;

  beforeEach(() => {
    chamadas = [];
    erroAoGravar = null;
    vi.spyOn(supabase, 'from').mockReturnValue({
      upsert: async (linhas: { id: string; ordem: number }[]) => {
        chamadas.push(`upsert ${linhas.map((l) => l.id + l.ordem)}`);
        return { error: erroAoGravar };
      },
      delete: () => ({
        in: async (_coluna: string, ids: string[]) => {
          chamadas.push(`delete ${ids}`);
          return { error: null };
        },
      }),
    } as never);
    vi.spyOn(TestBed.inject(Conteudo), 'carregar').mockResolvedValue(true);
  });

  afterEach(() => vi.restoreAllMocks());

  it('grava antes de excluir', async () => {
    await TestBed.inject(Admin).salvarLista('perguntas', [{ id: 'b' }, { id: 'novo' }], ['a', 'b']);
    expect(chamadas).toEqual(['upsert b0,novo1', 'delete a']);
  });

  it('não exclui nada se a gravação falhar', async () => {
    erroAoGravar = { message: 'falha' };
    await expect(TestBed.inject(Admin).salvarLista('perguntas', [{ id: 'novo' }], ['a'])).rejects.toThrow('falha');
    expect(chamadas).toEqual(['upsert novo0']);
  });
});
