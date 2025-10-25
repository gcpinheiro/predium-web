import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  CardComponent,
  TableComponent,
  TableColumn,
  BadgeComponent,
} from '../../../../shared/components/index';

interface Unit {
  number: string;
  type: string;
  status: 'occupied' | 'vacant';
  resident?: string;
  monthlyFee: number;
}

interface Resident {
  id: number;
  name: string;
  unit: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
}

interface Document {
  id: number;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
}

@Component({
  selector: 'app-condominium-details',
  standalone: true,
  imports: [CommonModule, RouterLink, CardComponent, TableComponent, BadgeComponent],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <a
            routerLink="/condominiums"
            class="text-primary hover:text-primary/80 text-sm font-medium mb-2 inline-block"
          >
            ← Back to Condominiums
          </a>
          <h1 class="text-3xl font-bold text-secondary">Central Plaza Towers</h1>
          <p class="text-gray-600 mt-1">📍 123 Main Street, Downtown</p>
        </div>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <app-card padding="md">
          <div class="text-center">
            <p class="text-sm text-gray-600 font-medium">Total Units</p>
            <p class="text-3xl font-bold text-secondary mt-2">150</p>
          </div>
        </app-card>

        <app-card padding="md">
          <div class="text-center">
            <p class="text-sm text-gray-600 font-medium">Occupied Units</p>
            <p class="text-3xl font-bold text-green-600 mt-2">145</p>
          </div>
        </app-card>

        <app-card padding="md">
          <div class="text-center">
            <p class="text-sm text-gray-600 font-medium">Vacant Units</p>
            <p class="text-3xl font-bold text-yellow-600 mt-2">5</p>
          </div>
        </app-card>

        <app-card padding="md">
          <div class="text-center">
            <p class="text-sm text-gray-600 font-medium">Monthly Revenue</p>
            <p class="text-3xl font-bold text-blue-600 mt-2">$47.5K</p>
          </div>
        </app-card>
      </section>

      <section>
        <div class="flex gap-4 border-b border-gray-200 mb-6">
          <button
            (click)="activeTab.set('units')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'units'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            Units ({{ units.length }})
          </button>
          <button
            (click)="activeTab.set('residents')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'residents'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            Residents ({{ residents.length }})
          </button>
          <button
            (click)="activeTab.set('documents')"
            [class]="
              'px-4 py-3 font-medium border-b-2 transition-colors ' +
              (activeTab() === 'documents'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-secondary')
            "
          >
            Documents ({{ documents.length }})
          </button>
        </div>

        <div *ngIf="activeTab() === 'units'" class="space-y-4">
          <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table class="w-full">
              <thead>
                <tr class="bg-gray-50 border-b border-gray-200">
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">
                    Unit Number
                  </th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Type</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Status</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Resident</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">
                    Monthly Fee
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  *ngFor="let unit of units"
                  class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-3 text-sm text-gray-700 font-medium">{{ unit.number }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ unit.type }}</td>
                  <td class="px-6 py-3 text-sm">
                    <app-badge
                      [variant]="unit.status === 'occupied' ? 'success' : 'warning'"
                      size="sm"
                    >
                      {{ unit.status | uppercase }}
                    </app-badge>
                  </td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ unit.resident || '-' }}</td>
                  <td class="px-6 py-3 text-sm font-semibold text-secondary">
                    \${{ unit.monthlyFee }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div *ngIf="activeTab() === 'residents'" class="space-y-4">
          <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table class="w-full">
              <thead>
                <tr class="bg-gray-50 border-b border-gray-200">
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Name</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Unit</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Email</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Phone</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  *ngFor="let resident of residents"
                  class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-3 text-sm text-gray-700 font-medium">{{ resident.name }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ resident.unit }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ resident.email }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ resident.phone }}</td>
                  <td class="px-6 py-3 text-sm">
                    <app-badge
                      [variant]="resident.status === 'active' ? 'success' : 'secondary'"
                      size="sm"
                    >
                      {{ resident.status | uppercase }}
                    </app-badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div *ngIf="activeTab() === 'documents'" class="space-y-4">
          <div class="flex justify-end mb-4">
            <button
              class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm"
            >
              Upload Document
            </button>
          </div>

          <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table class="w-full">
              <thead>
                <tr class="bg-gray-50 border-b border-gray-200">
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">
                    Document Name
                  </th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Type</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">
                    Upload Date
                  </th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Size</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  *ngFor="let doc of documents"
                  class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-3 text-sm text-gray-700 font-medium">📄 {{ doc.name }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ doc.type }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ doc.uploadDate }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ doc.size }}</td>
                  <td class="px-6 py-3 text-sm">
                    <button class="text-primary hover:text-primary/80 font-medium">Download</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CondominiumDetailsPage {
  activeTab = signal<'units' | 'residents' | 'documents'>('units');

  units: Unit[] = [
    {
      number: '101',
      type: '1 Bed / 1 Bath',
      status: 'occupied',
      resident: 'John Smith',
      monthlyFee: 1200,
    },
    {
      number: '102',
      type: '2 Bed / 2 Bath',
      status: 'occupied',
      resident: 'Sarah Johnson',
      monthlyFee: 1800,
    },
    { number: '103', type: '1 Bed / 1 Bath', status: 'vacant', monthlyFee: 1200 },
    {
      number: '201',
      type: '2 Bed / 2 Bath',
      status: 'occupied',
      resident: 'Mike Davis',
      monthlyFee: 1800,
    },
    {
      number: '202',
      type: '3 Bed / 2 Bath',
      status: 'occupied',
      resident: 'Emily Brown',
      monthlyFee: 2400,
    },
  ];

  residents: Resident[] = [
    {
      id: 1,
      name: 'John Smith',
      unit: '101',
      email: 'john@example.com',
      phone: '555-0101',
      status: 'active',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      unit: '102',
      email: 'sarah@example.com',
      phone: '555-0102',
      status: 'active',
    },
    {
      id: 3,
      name: 'Mike Davis',
      unit: '201',
      email: 'mike@example.com',
      phone: '555-0201',
      status: 'active',
    },
    {
      id: 4,
      name: 'Emily Brown',
      unit: '202',
      email: 'emily@example.com',
      phone: '555-0202',
      status: 'active',
    },
  ];

  documents: Document[] = [
    { id: 1, name: 'Building Regulations', type: 'PDF', uploadDate: '2024-01-15', size: '2.5 MB' },
    {
      id: 2,
      name: 'Fire Safety Certificate',
      type: 'PDF',
      uploadDate: '2024-02-01',
      size: '1.8 MB',
    },
    { id: 3, name: 'Insurance Policy', type: 'PDF', uploadDate: '2024-03-10', size: '3.2 MB' },
    { id: 4, name: 'Annual Audit Report', type: 'PDF', uploadDate: '2024-04-05', size: '4.1 MB' },
  ];

  constructor(private route: ActivatedRoute) {
    // TODO: Load data based on route parameter
  }
}
