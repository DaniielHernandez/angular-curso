import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./counter/pages/counter-page/counter-page').then(m => m.CounterPage)
  }
];
