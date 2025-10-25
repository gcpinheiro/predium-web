import { Routes } from '@angular/router';
import { ReportsAnalyticsPage } from './pages/analytics/reports-analytics.page';

export const reportsRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: ReportsAnalyticsPage },
    ],
  },
];
