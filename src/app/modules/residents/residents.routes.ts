import { Routes } from '@angular/router';
import { ResidentsListPage } from './pages/list/residents-list.page';

export const residentsRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: ResidentsListPage },
    ],
  },
];
