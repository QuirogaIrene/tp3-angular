import { Routes } from '@angular/router';
import { MainLayout } from './components/layouts/main-layout/main-layout';
import { Punto1 } from './components/punto1/punto1';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [

            { path: 'test', component: MainLayout },
            { path: 'punto1', component: Punto1 },
        ] 
    }
];
