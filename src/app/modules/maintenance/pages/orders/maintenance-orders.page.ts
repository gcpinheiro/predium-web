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
  BadgeComponent,
  ButtonComponent,
  InputComponent,
  ModalComponent,
  SelectComponent,
  TextareaComponent,
} from '../../../../shared/components/index';

interface MaintenanceOrder {
  id: number;
  unit: string;
  category: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  provider?: string;
  cost?: number;
  scheduledDate?: string;
  createdDate: string;
}

@Component({
  selector: 'app-maintenance-orders',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CardComponent,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
    ModalComponent,
    SelectComponent,
    TextareaComponent,
  ],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Maintenance</h1>
          <p class="text-gray-600 mt-1">Manage maintenance requests and schedules</p>
        </div>
        <app-button variant="primary" size="lg" (click)="openScheduleModal()">
          Schedule Maintenance
        </app-button>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Orders</p>
          <p class="text-3xl font-bold text-secondary mt-2">{{ orders.length }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Pending</p>
          <p class="text-3xl font-bold text-yellow-600 mt-2">{{ getPendingCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">In Progress</p>
          <p class="text-3xl font-bold text-blue-600 mt-2">{{ getInProgressCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Cost</p>
          <p class="text-3xl font-bold text-red-600 mt-2">\${{ getTotalCost() }}</p>
        </div>
      </section>

      <section class="space-y-6">
        <div class="flex gap-4 flex-col md:flex-row">
          <app-input type="text" placeholder="Search orders..." class="flex-1" />
          <select
            class="px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            class="px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200">
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Unit</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Category</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">
                  Description
                </th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Priority</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Status</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Provider</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Cost</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr
                *ngFor="let order of orders"
                class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <td class="px-6 py-3 text-sm text-gray-700 font-medium">{{ order.unit }}</td>
                <td class="px-6 py-3 text-sm text-gray-700">{{ order.category }}</td>
                <td class="px-6 py-3 text-sm text-gray-700">{{ order.description }}</td>
                <td class="px-6 py-3 text-sm">
                  <app-badge [variant]="getPriorityVariant(order.priority)" size="sm">
                    {{ order.priority | uppercase }}
                  </app-badge>
                </td>
                <td class="px-6 py-3 text-sm">
                  <app-badge [variant]="getStatusVariant(order.status)" size="sm">
                    {{ order.status | uppercase }}
                  </app-badge>
                </td>
                <td class="px-6 py-3 text-sm text-gray-700">{{ order.provider || '-' }}</td>
                <td class="px-6 py-3 text-sm font-semibold text-secondary">
                  {{ order.cost ? '$' + order.cost : '-' }}
                </td>
                <td class="px-6 py-3 text-sm">
                  <button
                    (click)="editOrder(order)"
                    class="text-primary hover:text-primary/80 font-medium"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <app-modal
        [isOpen]="showScheduleModal()"
        title="Schedule Maintenance"
        confirmText="Schedule"
        (closed)="showScheduleModal.set(false)"
        (confirmed)="submitSchedule()"
      >
        <form [formGroup]="scheduleForm" class="space-y-4">
          <app-input
            formControlName="unit"
            type="text"
            label="Unit"
            placeholder="Enter unit number"
            required
          />

          <app-select
            formControlName="category"
            label="Category"
            placeholder="Select category"
            [options]="categories"
            required
          />

          <app-input
            formControlName="description"
            type="text"
            label="Description"
            placeholder="Brief description"
            required
          />

          <app-select
            formControlName="priority"
            label="Priority"
            placeholder="Select priority"
            [options]="priorities"
            required
          />

          <app-input formControlName="scheduledDate" type="date" label="Scheduled Date" required />

          <app-input
            formControlName="provider"
            type="text"
            label="Service Provider"
            placeholder="Provider name"
          />

          <app-input
            formControlName="cost"
            type="number"
            label="Estimated Cost"
            placeholder="0.00"
          />
        </form>
      </app-modal>
    </div>
  `,
})
export class MaintenanceOrdersPage {
  showScheduleModal = signal(false);
  scheduleForm: FormGroup;

  categories = [
    { value: 'plumbing', label: 'Plumbing' },
    { value: 'electrical', label: 'Electrical' },
    { value: 'hvac', label: 'HVAC' },
    { value: 'painting', label: 'Painting' },
    { value: 'carpentry', label: 'Carpentry' },
    { value: 'landscaping', label: 'Landscaping' },
  ];

  priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ];

  orders: MaintenanceOrder[] = [
    {
      id: 1,
      unit: 'Unit 101',
      category: 'Plumbing',
      description: 'Leaking kitchen faucet',
      priority: 'medium',
      status: 'pending',
      createdDate: '2024-12-01',
    },
    {
      id: 2,
      unit: 'Unit 205',
      category: 'Electrical',
      description: 'Faulty ceiling light',
      priority: 'low',
      status: 'in-progress',
      provider: 'ABC Electrical',
      cost: 150,
      scheduledDate: '2024-12-05',
      createdDate: '2024-11-28',
    },
    {
      id: 3,
      unit: 'Unit 312',
      category: 'HVAC',
      description: 'AC not cooling',
      priority: 'high',
      status: 'pending',
      createdDate: '2024-12-02',
    },
    {
      id: 4,
      unit: 'Unit 107',
      category: 'Painting',
      description: 'Interior wall painting',
      priority: 'low',
      status: 'completed',
      provider: 'XYZ Painting Co',
      cost: 800,
      scheduledDate: '2024-11-20',
      createdDate: '2024-11-15',
    },
    {
      id: 5,
      unit: 'Unit 220',
      category: 'Carpentry',
      description: 'Door frame repair',
      priority: 'medium',
      status: 'in-progress',
      provider: 'Master Carpentry',
      cost: 300,
      scheduledDate: '2024-12-08',
      createdDate: '2024-11-30',
    },
  ];

  constructor(private fb: FormBuilder) {
    this.scheduleForm = this.fb.group({
      unit: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', Validators.required],
      priority: ['medium', Validators.required],
      scheduledDate: ['', Validators.required],
      provider: [''],
      cost: [''],
    });
  }

  openScheduleModal(): void {
    this.showScheduleModal.set(true);
  }

  submitSchedule(): void {
    if (this.scheduleForm.valid) {
      console.log('Schedule form:', this.scheduleForm.value);
      this.scheduleForm.reset();
    }
  }

  editOrder(order: MaintenanceOrder): void {
    // TODO: Implement edit functionality
    console.log('Edit order:', order);
  }

  getPendingCount(): number {
    return this.orders.filter((o) => o.status === 'pending').length;
  }

  getInProgressCount(): number {
    return this.orders.filter((o) => o.status === 'in-progress').length;
  }

  getTotalCost(): number {
    return this.orders.reduce((sum, o) => sum + (o.cost || 0), 0);
  }

  getStatusVariant(status: string): any {
    const variants: { [key: string]: any } = {
      pending: 'warning',
      'in-progress': 'info',
      completed: 'success',
    };
    return variants[status] || 'secondary';
  }

  getPriorityVariant(priority: string): any {
    const variants: { [key: string]: any } = {
      low: 'secondary',
      medium: 'warning',
      high: 'danger',
    };
    return variants[priority] || 'secondary';
  }
}
