import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CardComponent,
  BadgeComponent,
  ButtonComponent,
  InputComponent,
} from '../../../../shared/components/index';

interface Resident {
  id: number;
  name: string;
  email: string;
  phone: string;
  unit: string;
  moveInDate: string;
  status: 'active' | 'inactive' | 'pending';
  leaseType: string;
}

@Component({
  selector: 'app-residents-list',
  standalone: true,
  imports: [CommonModule, CardComponent, BadgeComponent, ButtonComponent, InputComponent],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Residents</h1>
          <p class="text-gray-600 mt-1">Manage resident information and status</p>
        </div>
        <app-button variant="primary" size="lg"> Add Resident </app-button>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Residents</p>
          <p class="text-3xl font-bold text-secondary mt-2">{{ residents.length }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Active</p>
          <p class="text-3xl font-bold text-green-600 mt-2">{{ getActiveCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Pending Approval</p>
          <p class="text-3xl font-bold text-yellow-600 mt-2">{{ getPendingCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Inactive</p>
          <p class="text-3xl font-bold text-red-600 mt-2">{{ getInactiveCount() }}</p>
        </div>
      </section>

      <section class="space-y-6">
        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div class="space-y-4 mb-6">
            <div class="flex gap-4 flex-col md:flex-row">
              <app-input
                type="text"
                placeholder="Search by name, email, or unit..."
                class="flex-1"
              />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-secondary mb-2">Status</label>
                <select
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-secondary mb-2">Lease Type</label>
                <select
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Types</option>
                  <option value="owner">Owner</option>
                  <option value="renter">Renter</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-secondary mb-2">Sort By</label>
                <select
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="unit">Unit Number</option>
                  <option value="moveInDate">Move-in Date</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            *ngFor="let resident of residents"
            class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div class="flex items-start justify-between mb-4">
              <div>
                <h3 class="text-lg font-semibold text-secondary">{{ resident.name }}</h3>
                <p class="text-sm text-gray-600 mt-1">Unit {{ resident.unit }}</p>
              </div>
              <app-badge [variant]="getStatusVariant(resident.status)" size="sm">
                {{ resident.status | uppercase }}
              </app-badge>
            </div>

            <div class="space-y-2 mb-4 pb-4 border-b border-gray-200">
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <span>📧</span>
                <a href="mailto:{{ resident.email }}" class="text-primary hover:text-primary/80">{{
                  resident.email
                }}</a>
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <span>📱</span>
                <a href="tel:{{ resident.phone }}" class="text-primary hover:text-primary/80">{{
                  resident.phone
                }}</a>
              </div>
              <div class="text-sm text-gray-600">
                <span>📅</span> Moved in: {{ resident.moveInDate }}
              </div>
              <div class="text-sm text-gray-600">
                <span>📜</span> {{ resident.leaseType | titlecase }} Lease
              </div>
            </div>

            <div class="flex gap-2">
              <button
                class="flex-1 px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                View
              </button>
              <button
                class="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ResidentsListPage {
  searchTerm = signal('');
  filterStatus = signal('');
  filterLeaseType = signal('');

  residents: Resident[] = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '555-0101',
      unit: '101',
      moveInDate: '2023-06-15',
      status: 'active',
      leaseType: 'owner',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '555-0102',
      unit: '102',
      moveInDate: '2023-08-20',
      status: 'active',
      leaseType: 'renter',
    },
    {
      id: 3,
      name: 'Mike Davis',
      email: 'mike.davis@email.com',
      phone: '555-0201',
      unit: '201',
      moveInDate: '2023-01-10',
      status: 'active',
      leaseType: 'owner',
    },
    {
      id: 4,
      name: 'Emily Brown',
      email: 'emily.b@email.com',
      phone: '555-0202',
      unit: '202',
      moveInDate: '2024-03-05',
      status: 'active',
      leaseType: 'renter',
    },
    {
      id: 5,
      name: 'Alex Martinez',
      email: 'alex.m@email.com',
      phone: '555-0103',
      unit: '103',
      moveInDate: '2024-09-01',
      status: 'pending',
      leaseType: 'renter',
    },
    {
      id: 6,
      name: 'Lisa Wong',
      email: 'lisa.w@email.com',
      phone: '555-0203',
      unit: '203',
      moveInDate: '2022-05-12',
      status: 'active',
      leaseType: 'owner',
    },
    {
      id: 7,
      name: 'Robert Taylor',
      email: 'robert.t@email.com',
      phone: '555-0104',
      unit: '104',
      moveInDate: '2023-11-08',
      status: 'inactive',
      leaseType: 'renter',
    },
    {
      id: 8,
      name: 'Jennifer Lee',
      email: 'jennifer.l@email.com',
      phone: '555-0301',
      unit: '301',
      moveInDate: '2024-02-14',
      status: 'active',
      leaseType: 'renter',
    },
    {
      id: 9,
      name: 'James Wilson',
      email: 'james.w@email.com',
      phone: '555-0105',
      unit: '105',
      moveInDate: '2024-11-01',
      status: 'pending',
      leaseType: 'renter',
    },
  ];

  getActiveCount(): number {
    return this.residents.filter((r) => r.status === 'active').length;
  }

  getPendingCount(): number {
    return this.residents.filter((r) => r.status === 'pending').length;
  }

  getInactiveCount(): number {
    return this.residents.filter((r) => r.status === 'inactive').length;
  }

  getStatusVariant(status: string): any {
    const variants: { [key: string]: any } = {
      active: 'success',
      pending: 'warning',
      inactive: 'secondary',
    };
    return variants[status] || 'secondary';
  }
}
