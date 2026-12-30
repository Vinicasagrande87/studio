import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Produtos } from './pages/produtos/produtos';
import { Procedimentos } from './pages/procedimentos/procedimentos';
import { Localizacao } from './pages/localizacao/localizacao';
import { Naoencontrada } from './pages/naoencontrada/naoencontrada';
import type { Painel } from './admin/painel/painel';
import { adminGuard } from './services/auth';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'produtos', component: Produtos },
  { path: 'procedimentos', component: Procedimentos },
  { path: 'localizacao', component: Localizacao },

  // Painel da administradora (carregado só quando acessado)
  { path: 'admin/login', loadComponent: () => import('./admin/login/login').then((m) => m.Login) },
  {
    path: 'admin/nova-senha',
    loadComponent: () => import('./admin/nova-senha/nova-senha').then((m) => m.NovaSenha),
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    canDeactivate: [(painel: Painel) => painel.podeSair()],
    loadComponent: () => import('./admin/painel/painel').then((m) => m.Painel),
  },

  { path: '**', component: Naoencontrada },
];
