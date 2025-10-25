import { Routes } from '@angular/router';
import { ReservationsPage } from './pages/reservations/reservations.page';

export const reservationsRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: ReservationsPage },
    ],
  },
];
