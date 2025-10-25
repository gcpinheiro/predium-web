import { Routes } from '@angular/router';
import { CommunicationNoticesPage } from './pages/notices/communication-notices.page';

export const communicationRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: CommunicationNoticesPage },
    ],
  },
];
