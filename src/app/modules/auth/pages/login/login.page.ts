import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonComponent, InputComponent } from '../../../../shared/components/index';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink, ButtonComponent, InputComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center px-4">
      <div class="w-full max-w-md">
        <div class="bg-white rounded-lg shadow-xl p-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-secondary">Predium</h1>
            <p class="text-gray-600 mt-2">Condominium Management System</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">
            <app-input
              formControlName="email"
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              required
            />

            <app-input
              formControlName="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              required
            />

            <div class="flex items-center justify-between text-sm">
              <label class="flex items-center gap-2">
                <input type="checkbox" class="w-4 h-4 border-gray-300 rounded" />
                <span class="text-gray-700">Remember me</span>
              </label>
              <a routerLink="/auth/forgot-password" class="text-primary hover:text-primary/80">
                Forgot password?
              </a>
            </div>

            <app-button variant="primary" size="lg" fullWidth type="submit">
              Sign In
            </app-button>
          </form>

          <div class="mt-6 pt-6 border-t border-gray-200 text-center">
            <p class="text-gray-600 text-sm">
              Don't have an account?
              <a routerLink="/auth/signup" class="text-primary hover:text-primary/80 font-semibold">
                Sign Up
              </a>
            </p>
          </div>
        </div>

        <div class="mt-6 text-center text-white text-sm">
          <p>Predium © 2024 · All rights reserved</p>
        </div>
      </div>
    </div>
  `,
})
export class LoginPage {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('Form value:', this.loginForm.value);
      // TODO: Call auth service
    }
  }
}
