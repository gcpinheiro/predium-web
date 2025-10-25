import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonComponent, InputComponent } from '../../../../shared/components/index';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    ButtonComponent,
    InputComponent,
  ],
  template: `
    <div
      class="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center px-4"
    >
      <div class="w-full max-w-md">
        <div class="bg-white rounded-lg shadow-xl p-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-secondary">Predium</h1>
            <p class="text-gray-600 mt-2">Reset Your Password</p>
          </div>

          <div *ngIf="!submitted" class="space-y-4">
            <p class="text-gray-600 text-sm mb-6">
              Enter your email address and we'll send you a link to reset your password.
            </p>

            <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()" class="space-y-4">
              <app-input
                formControlName="email"
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                required
              />

              <app-button variant="primary" size="lg" fullWidth type="submit">
                Send Reset Link
              </app-button>
            </form>

            <div class="text-center pt-4 border-t border-gray-200">
              <p class="text-gray-600 text-sm">
                Remember your password?
                <a
                  routerLink="/auth/login"
                  class="text-primary hover:text-primary/80 font-semibold"
                >
                  Sign In
                </a>
              </p>
            </div>
          </div>

          <div *ngIf="submitted" class="text-center space-y-4">
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg
                  class="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <h2 class="text-xl font-semibold text-secondary">Check Your Email</h2>
            <p class="text-gray-600 text-sm">
              We've sent a password reset link to {{ submittedEmail }}. Please check your email and
              click the link to reset your password.
            </p>

            <p class="text-gray-600 text-sm pt-4">
              Didn't receive the email?
              <button
                (click)="resetForm()"
                class="text-primary hover:text-primary/80 font-semibold"
              >
                Try another email
              </button>
            </p>

            <div class="text-center pt-4 border-t border-gray-200">
              <a routerLink="/auth/login" class="text-primary hover:text-primary/80 font-semibold">
                Back to Sign In
              </a>
            </div>
          </div>
        </div>

        <div class="mt-6 text-center text-white text-sm">
          <p>Predium © 2024 · All rights reserved</p>
        </div>
      </div>
    </div>
  `,
})
export class ForgotPasswordPage {
  forgotForm: FormGroup;
  submitted = false;
  submittedEmail = '';

  constructor(private fb: FormBuilder) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {
    if (this.forgotForm.valid) {
      this.submittedEmail = this.forgotForm.get('email')?.value || '';
      this.submitted = true;
      // TODO: Call auth service to send reset email
    }
  }

  resetForm(): void {
    this.submitted = false;
    this.forgotForm.reset();
  }
}
