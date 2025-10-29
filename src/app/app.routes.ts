import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Pizzahome } from './pizzahome/pizzahome';
import { Menu } from './menu/menu';
import { Cart } from './cart/cart';
import { Pagenotfound } from './pagenotfound/pagenotfound';
import { myguardGuard } from './myguard-guard';

export const routes: Routes = [
    {
        path:'pizzahome',
        component:Pizzahome
    },
    {
        path:'home',
        component:Home
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'menu',
        component:Menu
    },
    {
        path:'cart',
        component:Cart,canActivate:[myguardGuard]
    },
    {
        path:'**',
        component:Pagenotfound
    },
];
