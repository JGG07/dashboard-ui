import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'mercadeo',
    loadComponent: () =>
      import('./features/mercadeo/mercadeo').then(m => m.MercadeoComponent),
  },
  { path: '', redirectTo: 'mercadeo', pathMatch: 'full' },
];
