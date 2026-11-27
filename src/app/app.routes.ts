import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/event-list/event-list.component').then((m) => m.EventListComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];