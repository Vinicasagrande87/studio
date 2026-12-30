import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Páginas públicas: renderizadas a cada visita, já com o que foi editado no painel
  { path: '', renderMode: RenderMode.Server },
  { path: 'home', renderMode: RenderMode.Server },
  { path: 'procedimentos', renderMode: RenderMode.Server },
  { path: 'produtos', renderMode: RenderMode.Server },
  { path: 'localizacao', renderMode: RenderMode.Server },

  // Painel: só no navegador, onde existe a sessão da administradora
  { path: 'admin', renderMode: RenderMode.Client },
  { path: 'admin/**', renderMode: RenderMode.Client },

  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
