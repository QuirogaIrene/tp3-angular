import { Routes } from '@angular/router';
import { MainLayout } from './components/layouts/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            { path: 'test', component: MainLayout }
        ] 
    }
];
