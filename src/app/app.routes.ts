import { Routes } from '@angular/router';
import { MainLayoutComponent } from './shared/layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.routes').then((m) => m.authRoutes),
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./modules/dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
      },
      {
        path: 'condominiums',
        loadChildren: () =>
          import('./modules/condominiums/condominiums.routes').then((m) => m.condominiumsRoutes),
      },
      {
        path: 'residents',
        loadChildren: () =>
          import('./modules/residents/residents.routes').then((m) => m.residentsRoutes),
      },
      {
        path: 'finance',
        loadChildren: () => import('./modules/finance/finance.routes').then((m) => m.financeRoutes),
      },
      {
        path: 'maintenance',
        loadChildren: () =>
          import('./modules/maintenance/maintenance.routes').then((m) => m.maintenanceRoutes),
      },
      {
        path: 'communication',
        loadChildren: () =>
          import('./modules/communication/communication.routes').then((m) => m.communicationRoutes),
      },
      {
        path: 'reservations',
        loadChildren: () =>
          import('./modules/reservations/reservations.routes').then((m) => m.reservationsRoutes),
      },
      {
        path: 'reports',
        loadChildren: () => import('./modules/reports/reports.routes').then((m) => m.reportsRoutes),
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./modules/settings/settings.routes').then((m) => m.settingsRoutes),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
];
