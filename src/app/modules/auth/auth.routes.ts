import { Routes } from '@angular/router';
import { LoginPage } from './pages/login/login.page';
import { SignupPage } from './pages/signup/signup.page';
import { ForgotPasswordPage } from './pages/forgot-password/forgot-password.page';

export const authRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'login', component: LoginPage },
      { path: 'signup', component: SignupPage },
      { path: 'forgot-password', component: ForgotPasswordPage },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
];
