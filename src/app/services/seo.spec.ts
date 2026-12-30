import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { SITE_URL } from '../config';
import { routes } from '../app.routes';
import { Conteudo } from './conteudo';
import { Seo } from './seo';

describe('Seo', () => {
  const atributo = (seletor: string, nome: string) => document.head.querySelector(seletor)?.getAttribute(nome);

  async function abrir(url: string) {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    TestBed.inject(Seo);
    await TestBed.inject(Router).navigateByUrl(url);
    TestBed.tick();
  }

  it('usa os textos do painel, com URL canônica sem parâmetros', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    TestBed.inject(Conteudo).seo.update((s) => ({
      ...s,
      paginas: { ...s.paginas, localizacao: { titulo: 'Onde fica', descricao: '</script> teste' } },
    }));
    TestBed.inject(Seo);
    await TestBed.inject(Router).navigateByUrl('/localizacao?utm_source=insta');
    TestBed.tick();

    expect(document.title).toBe('Onde fica');
    expect(atributo('link[rel="canonical"]', 'href')).toBe(`${SITE_URL}/localizacao`);
    expect(atributo('meta[property="og:image"]', 'content')).toBe(`${SITE_URL}/compartilhar.jpg`);
    expect(document.head.querySelector('script[type="application/ld+json"]')?.textContent).not.toContain('<');
  });

  it('tira a página 404 do Google', async () => {
    await abrir('/nao-existe');
    expect(atributo('meta[name="robots"]', 'content')).toBe('noindex');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});
