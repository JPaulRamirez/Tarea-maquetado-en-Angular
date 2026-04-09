import { Routes } from '@angular/router';


export const routes: Routes = [
    
    {
        path: '',
        redirectTo: 'bienvenida',
        pathMatch: 'full'
    },
    {
        path:"login",
        loadComponent:()=>import("./auth/login/login")},
    {
        path:"register",
        loadComponent:()=>import("./auth/registro/registro"),
    },
    {
        path:"sobre-mi",
        loadComponent:()=>import("./pages/sobre-mi/sobre-mi"),
    },
    {
        path:"bienvenida",
        loadComponent:()=>import("./pages/bienvenida/bienvenida"),
    },
    {
        path:"**",
        loadComponent:()=>import("./pages/error/error"),
    }
];
