import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Produtos } from './pages/produtos/produtos';
import { Procedimentos } from './pages/procedimentos/procedimentos';
import { Naoencontrada } from './pages/naoencontrada/naoencontrada';
import { adminGuard } from './services/auth';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'produtos', component: Produtos },
  { path: 'procedimentos', component: Procedimentos },

  // Painel da administradora (carregado só quando acessado)
  { path: 'admin/login', loadComponent: () => import('./admin/login/login').then((m) => m.Login) },
  {
    path: 'admin/nova-senha',
    loadComponent: () => import('./admin/nova-senha/nova-senha').then((m) => m.NovaSenha),
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin/painel/painel').then((m) => m.Painel),
  },

  { path: '**', component: Naoencontrada },
];
