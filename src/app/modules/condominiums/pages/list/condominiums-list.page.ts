import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  CardComponent,
  BadgeComponent,
  ButtonComponent,
  InputComponent,
} from '../../../../shared/components/index';

interface Condominium {
  id: number;
  name: string;
  address: string;
  units: number;
  residents: number;
  status: 'active' | 'maintenance' | 'inactive';
  image?: string;
}

@Component({
  selector: 'app-condominiums-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CardComponent,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
  ],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Condominiums</h1>
          <p class="text-gray-600 mt-1">Manage your properties and units</p>
        </div>
        <app-button variant="primary" size="lg"> Add New Condominium </app-button>
      </section>

      <section class="flex gap-4 flex-col md:flex-row">
        <app-input type="text" placeholder="Search condominiums..." class="flex-1" />
        <select
          class="px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="maintenance">Maintenance</option>
          <option value="inactive">Inactive</option>
        </select>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          *ngFor="let condo of condominiums"
          class="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <div
            class="h-48 bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-5xl"
          >
            🏢
          </div>

          <div class="p-6">
            <h3 class="text-lg font-semibold text-secondary">{{ condo.name }}</h3>
            <p class="text-sm text-gray-600 mt-1">📍 {{ condo.address }}</p>

            <div class="flex gap-4 mt-4 pb-4 border-b border-gray-200">
              <div class="flex-1">
                <p class="text-xs text-gray-500 font-medium">Units</p>
                <p class="text-xl font-bold text-secondary mt-1">{{ condo.units }}</p>
              </div>
              <div class="flex-1">
                <p class="text-xs text-gray-500 font-medium">Residents</p>
                <p class="text-xl font-bold text-secondary mt-1">{{ condo.residents }}</p>
              </div>
            </div>

            <div class="mt-4 mb-4">
              <app-badge [variant]="getStatusVariant(condo.status)" size="sm">
                {{ condo.status | uppercase }}
              </app-badge>
            </div>

            <a
              [routerLink]="['/condominiums', condo.id]"
              class="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-center text-sm font-medium"
            >
              View Details
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CondominiumsListPage {
  condominiums: Condominium[] = [
    {
      id: 1,
      name: 'Central Plaza Towers',
      address: '123 Main Street, Downtown',
      units: 150,
      residents: 145,
      status: 'active',
    },
    {
      id: 2,
      name: 'Riverside Residences',
      address: '456 Park Avenue, Waterfront',
      units: 80,
      residents: 76,
      status: 'active',
    },
    {
      id: 3,
      name: 'Green Valley Complex',
      address: '789 Elm Road, Suburbs',
      units: 120,
      residents: 95,
      status: 'maintenance',
    },
    {
      id: 4,
      name: 'Sunset Heights',
      address: '321 Ocean Drive, Coastal',
      units: 100,
      residents: 88,
      status: 'active',
    },
    {
      id: 5,
      name: 'Downtown Lofts',
      address: '654 Broadway, Arts District',
      units: 60,
      residents: 52,
      status: 'active',
    },
    {
      id: 6,
      name: 'Hillside Towers',
      address: '987 Mountain View, Heights',
      units: 110,
      residents: 0,
      status: 'inactive',
    },
  ];

  getStatusVariant(status: string): any {
    const variants: { [key: string]: any } = {
      active: 'success',
      maintenance: 'warning',
      inactive: 'secondary',
    };
    return variants[status] || 'secondary';
  }
}
