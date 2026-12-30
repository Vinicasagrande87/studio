import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { paginasPublicas } from './config';
import { SECOES_PADRAO } from './data/padrao';
import { Naoencontrada } from './pages/naoencontrada/naoencontrada';
import { Produtos } from './pages/produtos/produtos';
import { Conteudo } from './services/conteudo';

describe('Página Produtos', () => {
  async function abrir(visivel?: boolean) {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    if (visivel !== undefined) TestBed.inject(Conteudo).secoes.update((s) => ({ ...s, produtos: visivel }));
    const harness = await RouterTestingHarness.create('/produtos');
    return harness.routeDebugElement?.componentInstance;
  }

  it('começa escondida', async () => {
    expect(await abrir()).toBeInstanceOf(Naoencontrada);
    expect(paginasPublicas(SECOES_PADRAO)).not.toContain('/produtos');
  });

  it('abre quando está visível', async () => {
    expect(await abrir(true)).toBeInstanceOf(Produtos);
  });

  it('cai na página 404 quando está escondida no painel', async () => {
    expect(await abrir(false)).toBeInstanceOf(Naoencontrada);
  });

  it('só entra no sitemap quando está visível', () => {
    expect(paginasPublicas({ produtos: true })).toContain('/produtos');
    expect(paginasPublicas({ produtos: false })).toEqual(['/home', '/procedimentos', '/localizacao']);
  });
});
