import { Routes } from '@angular/router';
import { SettingsPage } from './pages/settings/settings.page';

export const settingsRoutes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: SettingsPage },
    ],
  },
];
