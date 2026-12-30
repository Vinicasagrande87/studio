/**
 * Endereço oficial do site, sem barra no final.
 * Ao trocar de domínio, mude SÓ aqui: canonical, Open Graph, sitemap, robots.txt,
 * dados estruturados e hosts aceitos pelo servidor usam este valor.
 */
export const SITE_URL = 'https://studio-dai-raupp.vercel.app';

export const NOME_SITE = 'Studio Dai Raupp';

/** Páginas públicas que entram no sitemap.xml. */
export const PAGINAS_PUBLICAS = ['/home', '/procedimentos', '/produtos', '/localizacao'];

/** Transforma um caminho do site (ou o nome de uma foto da pasta public/) em URL completa. */
export function urlCompleta(caminho: string): string {
  return /^https?:\/\//i.test(caminho) ? caminho : `${SITE_URL}/${caminho.replace(/^\/+/, '')}`;
}
