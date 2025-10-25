import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CardComponent, BadgeComponent, ButtonComponent, InputComponent, ModalComponent, SelectComponent, TextareaComponent } from '../../../../shared/components/index';

interface Notice {
  id: number;
  title: string;
  content: string;
  category: string;
  author: string;
  date: string;
  attachments?: string[];
  priority: 'normal' | 'high';
}

@Component({
  selector: 'app-communication-notices',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CardComponent, BadgeComponent, ButtonComponent, InputComponent, ModalComponent, SelectComponent, TextareaComponent],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Communication</h1>
          <p class="text-gray-600 mt-1">Manage notices and announcements</p>
        </div>
        <app-button
          variant="primary"
          size="lg"
          (click)="openPostModal()"
        >
          Post Notice
        </app-button>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Notices</p>
          <p class="text-3xl font-bold text-secondary mt-2">{{ notices.length }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">This Month</p>
          <p class="text-3xl font-bold text-blue-600 mt-2">{{ getThisMonthCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">High Priority</p>
          <p class="text-3xl font-bold text-red-600 mt-2">{{ getHighPriorityCount() }}</p>
        </div>
      </section>

      <section class="space-y-6">
        <div class="flex gap-4 flex-col md:flex-row">
          <app-input
            type="text"
            placeholder="Search notices..."
            class="flex-1"
          />
          <select class="px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="">All Categories</option>
            <option value="maintenance">Maintenance</option>
            <option value="event">Event</option>
            <option value="payment">Payment</option>
            <option value="security">Security</option>
            <option value="announcement">Announcement</option>
          </select>
        </div>

        <div class="space-y-4">
          <div *ngFor="let notice of notices" class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-start justify-between mb-3">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-secondary">{{ notice.title }}</h3>
                <p class="text-sm text-gray-600 mt-1">
                  By {{ notice.author }} • {{ notice.date }}
                </p>
              </div>
              <div class="flex gap-2">
                <app-badge [variant]="getCategoryVariant(notice.category)" size="sm">
                  {{ notice.category | titlecase }}
                </app-badge>
                <app-badge
                  *ngIf="notice.priority === 'high'"
                  variant="danger"
                  size="sm"
                >
                  URGENT
                </app-badge>
              </div>
            </div>

            <p class="text-gray-700 mb-4">{{ notice.content }}</p>

            <div *ngIf="notice.attachments && notice.attachments.length > 0" class="mb-4">
              <p class="text-sm font-medium text-secondary mb-2">Attachments:</p>
              <div class="flex flex-wrap gap-2">
                <a
                  *ngFor="let attachment of notice.attachments"
                  href="#"
                  class="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors"
                >
                  📎 {{ attachment }}
                </a>
              </div>
            </div>

            <div class="flex gap-3">
              <button class="text-primary hover:text-primary/80 font-medium text-sm">Edit</button>
              <button class="text-red-600 hover:text-red-700 font-medium text-sm">Delete</button>
            </div>
          </div>
        </div>
      </section>

      <app-modal
        [isOpen]="showPostModal()"
        title="Post New Notice"
        confirmText="Publish"
        (closed)="showPostModal.set(false)"
        (confirmed)="submitNotice()"
      >
        <form [formGroup]="noticeForm" class="space-y-4">
          <app-input
            formControlName="title"
            type="text"
            label="Title"
            placeholder="Notice title"
            required
          />

          <app-select
            formControlName="category"
            label="Category"
            placeholder="Select category"
            [options]="categories"
            required
          />

          <app-textarea
            formControlName="content"
            label="Content"
            placeholder="Write your notice here..."
            [rows]="5"
            required
          />

          <app-select
            formControlName="priority"
            label="Priority"
            placeholder="Select priority"
            [options]="priorities"
          />

          <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400 transition-colors">
            <p class="text-gray-600">📎 Drag files here or click to upload</p>
            <p class="text-xs text-gray-500 mt-1">Max 5 MB per file</p>
          </div>
        </form>
      </app-modal>
    </div>
  `,
})
export class CommunicationNoticesPage {
  showPostModal = signal(false);
  noticeForm: FormGroup;

  categories = [
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'event', label: 'Event' },
    { value: 'payment', label: 'Payment' },
    { value: 'security', label: 'Security' },
    { value: 'announcement', label: 'Announcement' },
  ];

  priorities = [
    { value: 'normal', label: 'Normal' },
    { value: 'high', label: 'High (Urgent)' },
  ];

  notices: Notice[] = [
    {
      id: 1,
      title: 'Building Maintenance Scheduled',
      content: 'Exterior building maintenance will be conducted on December 10-12, 2024. Please expect some noise and temporary water shutoffs.',
      category: 'maintenance',
      author: 'Management Office',
      date: '2024-12-01',
      priority: 'normal',
      attachments: ['maintenance-schedule.pdf'],
    },
    {
      id: 2,
      title: 'Holiday Party - You Are Invited!',
      content: 'Join us for our annual holiday celebration on December 15th at the community center. Light refreshments and festive music. RSVP by Dec 12.',
      category: 'event',
      author: 'Social Committee',
      date: '2024-11-28',
      priority: 'normal',
    },
    {
      id: 3,
      title: 'Water Shutoff - Emergency Repairs',
      content: 'URGENT: Water will be shut off tomorrow morning from 6 AM - 12 PM for emergency pipe repairs in Unit 201. All residents are advised to fill water containers.',
      category: 'maintenance',
      author: 'Emergency Response',
      date: '2024-12-03',
      priority: 'high',
    },
    {
      id: 4,
      title: 'Monthly Maintenance Fee Payment Due',
      content: 'Your monthly maintenance fee of $315 is due by December 5th. Please pay through the resident portal or mail a check to the management office.',
      category: 'payment',
      author: 'Finance Department',
      date: '2024-11-25',
      priority: 'normal',
    },
    {
      id: 5,
      title: 'Security Upgrade - New Gate System',
      content: 'We have installed a new access gate system. All residents will receive new key cards by December 5th. Please visit the management office for your card.',
      category: 'security',
      author: 'Security Team',
      date: '2024-11-20',
      priority: 'normal',
      attachments: ['gate-system-guide.pdf', 'faq.pdf'],
    },
  ];

  constructor(private fb: FormBuilder) {
    this.noticeForm = this.fb.group({
      title: ['', Validators.required],
      category: ['announcement', Validators.required],
      content: ['', Validators.required],
      priority: ['normal'],
    });
  }

  openPostModal(): void {
    this.showPostModal.set(true);
  }

  submitNotice(): void {
    if (this.noticeForm.valid) {
      console.log('Notice form:', this.noticeForm.value);
      this.noticeForm.reset();
      this.showPostModal.set(false);
    }
  }

  getThisMonthCount(): number {
    return this.notices.length;
  }

  getHighPriorityCount(): number {
    return this.notices.filter(n => n.priority === 'high').length;
  }

  getCategoryVariant(category: string): any {
    const variants: { [key: string]: any } = {
      maintenance: 'warning',
      event: 'info',
      payment: 'secondary',
      security: 'danger',
      announcement: 'success',
    };
    return variants[category] || 'secondary';
  }
}
