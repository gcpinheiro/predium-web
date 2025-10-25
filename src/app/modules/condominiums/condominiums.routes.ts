import { Routes } from '@angular/router';
import { CondominiumsListPage } from './pages/list/condominiums-list.page';
import { CondominiumDetailsPage } from './pages/details/condominium-details.page';

export const condominiumsRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: CondominiumsListPage },
      { path: ':id', component: CondominiumDetailsPage },
    ],
  },
];
