import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Produtos } from './pages/produtos/produtos';
import { Procedimentos } from './pages/procedimentos/procedimentos';
import { Naoencontrada } from './pages/naoencontrada/naoencontrada';

export const routes: Routes = [

    { path: '', redirectTo: 'home', pathMatch: 'full' },


    {path:'home', component: Home},

    {path:'produtos', component: Produtos},

    {path:'procedimentos', component: Procedimentos},

    {path:'**', component: Naoencontrada}
];
