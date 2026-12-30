import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { NOME_SITE, urlCompleta } from '../config';
import { PaginaSeo } from '../data/modelos';
import { ENDERECO_PADRAO, SEO_PADRAO } from '../data/padrao';
import { Conteudo } from './conteudo';
import { dadosEstruturados } from './dados-estruturados';

/** Título, descrição, prévia de link e dados estruturados de cada página. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly conteudo = inject(Conteudo);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  /** Página atual; `chave` vem do `data.seo` da rota (vazia no painel e na 404). */
  private readonly pagina = signal<{ caminho: string; chave?: PaginaSeo } | null>(null);

  constructor() {
    const router = inject(Router);
    router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        let rota = router.routerState.snapshot.root;
        while (rota.firstChild) rota = rota.firstChild;
        this.pagina.set({ caminho: e.urlAfterRedirects.split(/[?#]/)[0], chave: rota.data['seo'] });
      });

    effect(() => {
      const pagina = this.pagina();
      if (pagina) this.aplicar(pagina.caminho, pagina.chave);
    });
  }

  private aplicar(caminho: string, chave?: PaginaSeo): void {
    if (!chave) {
      const nome = caminho.startsWith('/admin') ? 'Painel' : 'Página não encontrada';
      this.title.setTitle(`${nome} | ${NOME_SITE}`);
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
      this.canonical(null);
      this.jsonLd(null);
      return;
    }

    const seo = this.conteudo.seo();
    const contato = this.conteudo.contato();
    const { titulo, descricao } = seo.paginas[chave];
    const url = urlCompleta(caminho);
    const imagem = seo.imagem || SEO_PADRAO.imagem;

    this.title.setTitle(titulo);
    this.meta.removeTag('name="robots"');
    this.meta.updateTag({ name: 'description', content: descricao });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    const og = {
      type: 'website',
      locale: 'pt_BR',
      site_name: NOME_SITE,
      title: titulo,
      description: descricao,
      url,
      image: urlCompleta(imagem),
      'image:alt': NOME_SITE,
    };
    for (const [nome, content] of Object.entries(og)) {
      this.meta.updateTag({ property: `og:${nome}`, content });
    }

    this.canonical(url);
    this.jsonLd(
      dadosEstruturados(
        contato,
        contato.endereco.trim() || ENDERECO_PADRAO,
        seo.paginas.home.descricao,
        imagem,
      ),
    );
  }

  private canonical(url: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private jsonLd(dados: object | null): void {
    let script = this.doc.head.querySelector('script[type="application/ld+json"]');
    if (!dados) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.doc.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      this.doc.head.appendChild(script);
    }
    // "<" escapado: um texto do painel não consegue fechar a tag <script>
    script.textContent = JSON.stringify(dados).replace(/</g, '\\u003c');
  }
}
