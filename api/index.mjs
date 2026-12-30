// Função da Vercel que entrega as páginas renderizadas pelo servidor do Angular.
// Os arquivos estáticos (fotos, JS, CSS) são servidos direto pela Vercel, sem passar por aqui.
export default async function handler(req, res) {
  const { reqHandler } = await import('../dist/studio-dai-raupp/server/server.mjs');
  return reqHandler(req, res);
}
