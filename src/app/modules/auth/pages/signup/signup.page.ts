import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ButtonComponent, InputComponent } from '../../../../shared/components/index';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink, ButtonComponent, InputComponent],
  template: `
    <div
      class="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center px-4"
    >
      <div class="w-full max-w-md">
        <div class="bg-white rounded-lg shadow-xl p-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-secondary">Predium</h1>
            <p class="text-gray-600 mt-2">Create Your Account</p>
          </div>

          <form [formGroup]="signupForm" (ngSubmit)="onSubmit()" class="space-y-4">
            <app-input
              formControlName="fullName"
              type="text"
              label="Full Name"
              placeholder="John Doe"
              required
            />

            <app-input
              formControlName="email"
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              required
            />

            <app-input
              formControlName="phone"
              type="tel"
              label="Phone Number"
              placeholder="+1 (555) 000-0000"
            />

            <app-input
              formControlName="password"
              type="password"
              label="Password"
              placeholder="At least 8 characters"
              required
            />

            <app-input
              formControlName="confirmPassword"
              type="password"
              label="Confirm Password"
              placeholder="Confirm your password"
              required
            />

            <label class="flex items-start gap-2 text-sm">
              <input type="checkbox" class="w-4 h-4 border-gray-300 rounded mt-1" required />
              <span class="text-gray-700">
                I agree to the
                <a href="#" class="text-primary hover:text-primary/80">Terms of Service</a>
                and
                <a href="#" class="text-primary hover:text-primary/80">Privacy Policy</a>
              </span>
            </label>

            <app-button variant="primary" size="lg" fullWidth type="submit">
              Create Account
            </app-button>
          </form>

          <div class="mt-6 pt-6 border-t border-gray-200 text-center">
            <p class="text-gray-600 text-sm">
              Already have an account?
              <a routerLink="/auth/login" class="text-primary hover:text-primary/80 font-semibold">
                Sign In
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
export class SignupPage {
  signupForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      console.log('Form value:', this.signupForm.value);
      // TODO: Call auth service
    }
  }
}
