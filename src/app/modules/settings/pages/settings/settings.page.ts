import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import {
  CardComponent,
  ButtonComponent,
  InputComponent,
  SelectComponent,
} from '../../../../shared/components/index';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CardComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  template: `
    <div class="space-y-8">
      <section>
        <h1 class="text-3xl font-bold text-secondary">Settings</h1>
        <p class="text-gray-600 mt-1">Manage your Predium configuration and preferences</p>
      </section>

      <section class="space-y-6">
        <div class="flex gap-4 border-b border-gray-200 mb-6">
          <button
            (click)="activeTab.set('general')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'general'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            General Settings
          </button>
          <button
            (click)="activeTab.set('appearance')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'appearance'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            Appearance
          </button>
          <button
            (click)="activeTab.set('notifications')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'notifications'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            Notifications
          </button>
          <button
            (click)="activeTab.set('security')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'security'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            Security
          </button>
        </div>

        <!-- General Settings Tab -->
        <div *ngIf="activeTab() === 'general'" class="space-y-6">
          <app-card title="Organization Information" description="Update your condominium details">
            <form [formGroup]="generalForm" class="space-y-4">
              <app-input
                formControlName="companyName"
                type="text"
                label="Organization Name"
                placeholder="Predium Management"
              />

              <app-input
                formControlName="email"
                type="email"
                label="Email Address"
                placeholder="contact@predium.com"
              />

              <app-input
                formControlName="phone"
                type="tel"
                label="Phone Number"
                placeholder="+1 (555) 000-0000"
              />

              <app-input
                formControlName="address"
                type="text"
                label="Address"
                placeholder="123 Main Street"
              />

              <app-select
                formControlName="timezone"
                label="Timezone"
                placeholder="Select timezone"
                [options]="timezones"
              />

              <div class="flex gap-3">
                <app-button variant="primary" size="md">Save Changes</app-button>
                <app-button variant="ghost" size="md">Cancel</app-button>
              </div>
            </form>
          </app-card>
        </div>

        <!-- Appearance Tab -->
        <div *ngIf="activeTab() === 'appearance'" class="space-y-6">
          <app-card title="Theme Settings" description="Customize the look and feel">
            <div class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-secondary mb-3">Color Theme</label>
                <div class="flex gap-4">
                  <button
                    (click)="currentTheme.set('light')"
                    [class]="
                      'px-6 py-3 rounded-lg border-2 transition-colors ' +
                      (currentTheme() === 'light'
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300')
                    "
                  >
                    ☀️ Light
                  </button>
                  <button
                    (click)="currentTheme.set('dark')"
                    [class]="
                      'px-6 py-3 rounded-lg border-2 transition-colors ' +
                      (currentTheme() === 'dark'
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300')
                    "
                  >
                    🌙 Dark
                  </button>
                  <button
                    (click)="currentTheme.set('auto')"
                    [class]="
                      'px-6 py-3 rounded-lg border-2 transition-colors ' +
                      (currentTheme() === 'auto'
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300')
                    "
                  >
                    🔄 Auto
                  </button>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-secondary mb-3">Primary Color</label>
                <div class="flex gap-3">
                  <button
                    *ngFor="let color of colorOptions"
                    (click)="currentColor.set(color.value)"
                    [style.backgroundColor]="color.bg"
                    [class]="
                      'w-10 h-10 rounded-full border-2 transition-transform ' +
                      (currentColor() === color.value
                        ? 'border-gray-900 ring-2 ring-gray-400'
                        : 'border-gray-300')
                    "
                    [title]="color.label"
                  />
                </div>
              </div>
            </div>
          </app-card>

          <app-card title="Logo & Branding" description="Upload your organization logo">
            <div class="space-y-4">
              <div
                class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
              >
                <div class="text-4xl mb-2">🖼️</div>
                <p class="text-gray-600 font-medium">Drag your logo here or click to upload</p>
                <p class="text-sm text-gray-500 mt-1">PNG, JPG or SVG (Max 2 MB)</p>
              </div>
              <p class="text-sm text-gray-600">Recommended size: 200x200px</p>
              <div class="flex gap-3">
                <app-button variant="primary" size="md">Upload Logo</app-button>
                <app-button variant="ghost" size="md">Remove</app-button>
              </div>
            </div>
          </app-card>
        </div>

        <!-- Notifications Tab -->
        <div *ngIf="activeTab() === 'notifications'" class="space-y-6">
          <app-card title="Email Notifications" description="Control what emails you receive">
            <div class="space-y-4">
              <div
                *ngFor="let notif of emailNotifications"
                class="flex items-center justify-between pb-4 border-b border-gray-200 last:border-0 last:pb-0"
              >
                <div>
                  <p class="font-medium text-secondary">{{ notif.label }}</p>
                  <p class="text-sm text-gray-600">{{ notif.description }}</p>
                </div>
                <input
                  type="checkbox"
                  [checked]="notif.enabled"
                  (change)="toggleNotification(notif)"
                  class="w-5 h-5 border-gray-300 rounded cursor-pointer"
                />
              </div>
            </div>
          </app-card>

          <app-card title="Notification Frequency" description="How often to send notifications">
            <app-select
              label="Email Digest"
              placeholder="Select frequency"
              [options]="frequencyOptions"
            />
          </app-card>
        </div>

        <!-- Security Tab -->
        <div *ngIf="activeTab() === 'security'" class="space-y-6">
          <app-card title="Change Password" description="Update your account password">
            <form [formGroup]="securityForm" class="space-y-4">
              <app-input
                formControlName="currentPassword"
                type="password"
                label="Current Password"
                placeholder="Enter current password"
              />

              <app-input
                formControlName="newPassword"
                type="password"
                label="New Password"
                placeholder="Enter new password"
              />

              <app-input
                formControlName="confirmPassword"
                type="password"
                label="Confirm Password"
                placeholder="Confirm new password"
              />

              <div class="flex gap-3">
                <app-button variant="primary" size="md">Update Password</app-button>
                <app-button variant="ghost" size="md">Cancel</app-button>
              </div>
            </form>
          </app-card>

          <app-card title="Two-Factor Authentication" description="Add an extra layer of security">
            <div class="space-y-4">
              <p class="text-sm text-gray-600">
                Two-factor authentication is not currently enabled. Enable it to add extra security
                to your account.
              </p>
              <app-button variant="primary" size="md">Enable 2FA</app-button>
            </div>
          </app-card>

          <app-card title="Session Management" description="Manage your active sessions">
            <div class="space-y-3">
              <div class="flex items-center justify-between pb-3 border-b border-gray-200">
                <div>
                  <p class="font-medium text-secondary">Current Session</p>
                  <p class="text-sm text-gray-600">Last active: 2 minutes ago</p>
                </div>
                <span class="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded"
                  >ACTIVE</span
                >
              </div>
              <app-button variant="ghost" size="md">Sign Out All Other Sessions</app-button>
            </div>
          </app-card>
        </div>
      </section>
    </div>
  `,
})
export class SettingsPage {
  activeTab = signal<'general' | 'appearance' | 'notifications' | 'security'>('general');
  currentTheme = signal<'light' | 'dark' | 'auto'>('light');
  currentColor = signal('primary');

  generalForm: FormGroup;
  securityForm: FormGroup;

  timezones = [
    { value: 'utc', label: 'UTC' },
    { value: 'est', label: 'Eastern (EST)' },
    { value: 'cst', label: 'Central (CST)' },
    { value: 'mst', label: 'Mountain (MST)' },
    { value: 'pst', label: 'Pacific (PST)' },
  ];

  colorOptions = [
    { value: 'primary', label: 'Blue', bg: '#0066cc' },
    { value: 'green', label: 'Green', bg: '#10b981' },
    { value: 'purple', label: 'Purple', bg: '#8b5cf6' },
    { value: 'red', label: 'Red', bg: '#ef4444' },
    { value: 'orange', label: 'Orange', bg: '#f59e0b' },
  ];

  emailNotifications = signal([
    {
      label: 'Payment Reminders',
      description: 'Get reminded about due payments',
      enabled: true,
      id: 'payment',
    },
    {
      label: 'Maintenance Updates',
      description: 'Receive updates on maintenance requests',
      enabled: true,
      id: 'maintenance',
    },
    {
      label: 'New Residents',
      description: 'Notification when new residents join',
      enabled: false,
      id: 'residents',
    },
    {
      label: 'Notices Posted',
      description: 'Get notified of new announcements',
      enabled: true,
      id: 'notices',
    },
    {
      label: 'Reserved Spaces',
      description: 'Confirmation of space reservations',
      enabled: true,
      id: 'reservations',
    },
    {
      label: 'Finance Reports',
      description: 'Monthly financial summaries',
      enabled: false,
      id: 'reports',
    },
  ]);

  frequencyOptions = [
    { value: 'immediate', label: 'Immediate' },
    { value: 'daily', label: 'Daily Digest' },
    { value: 'weekly', label: 'Weekly Digest' },
  ];

  constructor(private fb: FormBuilder) {
    this.generalForm = this.fb.group({
      companyName: ['Predium Management'],
      email: ['contact@predium.com'],
      phone: ['+1 (555) 123-4567'],
      address: ['123 Main Street, Downtown'],
      timezone: ['est'],
    });

    this.securityForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    });
  }

  toggleNotification(notif: any): void {
    notif.enabled = !notif.enabled;
  }
}
