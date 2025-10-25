import { Routes } from '@angular/router';
import { FinanceOverviewPage } from './pages/overview/finance-overview.page';

export const financeRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: FinanceOverviewPage },
    ],
  },
];
