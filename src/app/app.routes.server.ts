import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Páginas públicas: renderizadas a cada visita, já com o que foi editado no painel
  { path: '', renderMode: RenderMode.Server },
  { path: 'home', renderMode: RenderMode.Server },
  { path: 'procedimentos', renderMode: RenderMode.Server },
  // Pode ser escondida no painel: nesse caso a página 404 troca o status da resposta (ver Naoencontrada)
  { path: 'produtos', renderMode: RenderMode.Server },
  { path: 'localizacao', renderMode: RenderMode.Server },

  // Painel: só no navegador, onde existe a sessão da administradora
  { path: 'admin', renderMode: RenderMode.Client },
  { path: 'admin/**', renderMode: RenderMode.Client },

  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
