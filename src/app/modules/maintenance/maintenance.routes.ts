import { Routes } from '@angular/router';
import { MaintenanceOrdersPage } from './pages/orders/maintenance-orders.page';

export const maintenanceRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: MaintenanceOrdersPage },
    ],
  },
];
