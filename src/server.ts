import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { SITE_URL, paginasPublicas, urlCompleta } from './app/config';
import { SECOES_PADRAO } from './app/data/padrao';
import { supabase } from './app/shared/supabase';

const browserDistFolder = join(import.meta.dirname, '../browser');

// Domínio de config.ts + domínio de produção que a Vercel informa, para uma troca de domínio não
// derrubar o site. Qualquer outro host é recusado pelo Angular.
const dominios = [new URL(SITE_URL).hostname, process.env['VERCEL_PROJECT_PRODUCTION_URL']]
  .filter((d) => !!d)
  .flatMap((d) => [d!, d!.startsWith('www.') ? d!.slice(4) : `www.${d}`]);

const app = express();
const angularApp = new AngularNodeAppEngine({
  // *.vercel.app cobre as prévias dos pull requests
  allowedHosts: [...dominios, '*.vercel.app', 'localhost', '127.0.0.1'],
  // A Vercel define estes cabeçalhos; o host ainda é conferido na lista acima
  trustProxyHeaders: ['x-forwarded-for', 'x-forwarded-host', 'x-forwarded-port', 'x-forwarded-proto'],
});

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send(`User-agent: *\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
});

app.get('/sitemap.xml', async (_req, res) => {
  // Em caso de falha do banco, `data` vem vazio e vale o padrão
  const { data } = await supabase
    .from('site_conteudo')
    .select('dados')
    .eq('chave', 'secoes')
    .abortSignal(AbortSignal.timeout(4000))
    .maybeSingle();
  const urls = paginasPublicas({ ...SECOES_PADRAO, ...data?.dados }).map((p) => `  <url><loc>${urlCompleta(p)}</loc></url>`).join('\n');
  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
});

/** Arquivos estáticos (na Vercel eles são servidos antes de chegar aqui). */
app.use(express.static(browserDistFolder, { maxAge: '1y', index: false, redirect: false }));

/** Todo o resto é renderizado pelo Angular. */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/** Servidor local: npm run serve:ssr:studio-dai-raupp */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Servidor em http://localhost:${port}`);
  });
}

/** Usado pelo Angular CLI e pela função da Vercel (api/index.mjs). */
export const reqHandler = createNodeRequestHandler(app);
