import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./bases/pages/counter/counter-page.component').then(m => m.CounterPageComponent)
  },
  {
    path: 'counter',
    loadComponent: () => import('./bases/pages/counter/counter-page.component').then(m => m.CounterPageComponent)
  },
  {
    path: 'tasks',
    loadComponent: () => import('./bases/pages/task-manager/task-manager.component').then(m => m.TaskManagerComponent)
  },
  {
    path: 'cinema',
    loadChildren: () => import('./cinema/cinema.routes')
  },

  {
    path: '**',
    redirectTo: ''
  }
];
