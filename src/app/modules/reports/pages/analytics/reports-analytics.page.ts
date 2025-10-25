import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CardComponent,
  ChartComponent,
  ChartData,
  ButtonComponent,
} from '../../../../shared/components/index';

@Component({
  selector: 'app-reports-analytics',
  standalone: true,
  imports: [CommonModule, CardComponent, ChartComponent, ButtonComponent],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Reports & Analytics</h1>
          <p class="text-gray-600 mt-1">View comprehensive analytics and generate reports</p>
        </div>
      </section>

      <section class="space-y-6">
        <div class="flex gap-3 flex-wrap">
          <button
            class="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium flex items-center gap-2"
          >
            📊 Export as PDF
          </button>
          <button
            class="px-6 py-2.5 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors font-medium flex items-center gap-2"
          >
            📈 Export as Excel
          </button>
          <button
            class="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
          >
            📧 Email Report
          </button>
          <select
            class="px-4 py-2.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">This Month</option>
            <option value="">Last Month</option>
            <option value="">Last Quarter</option>
            <option value="">Last Year</option>
            <option value="">Custom Range</option>
          </select>
        </div>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card title="Revenue Trend" description="Monthly revenue for the past 6 months">
          <app-chart [data]="revenueData" />
        </app-card>

        <app-card title="Occupancy Rate" description="Unit occupancy percentage">
          <app-chart [data]="occupancyData" />
        </app-card>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card title="Maintenance Costs" description="Monthly maintenance expense trend">
          <app-chart [data]="maintenanceCosts" />
        </app-card>

        <app-card title="Payment Collection" description="Payment status breakdown">
          <app-chart [data]="paymentData" />
        </app-card>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <app-card title="Key Metrics" padding="lg">
          <div class="space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Average Rent/Month</span>
              <span class="font-bold text-secondary">$1,450</span>
            </div>
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Occupancy Rate</span>
              <span class="font-bold text-green-600">96.7%</span>
            </div>
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Collection Rate</span>
              <span class="font-bold text-green-600">98.2%</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Days to Collect</span>
              <span class="font-bold text-secondary">5.2</span>
            </div>
          </div>
        </app-card>

        <app-card title="Resident Statistics" padding="lg">
          <div class="space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Total Residents</span>
              <span class="font-bold text-secondary">145</span>
            </div>
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Owner Units</span>
              <span class="font-bold text-secondary">78</span>
            </div>
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Renter Units</span>
              <span class="font-bold text-secondary">67</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">New Residents</span>
              <span class="font-bold text-secondary">12</span>
            </div>
          </div>
        </app-card>

        <app-card title="Financial Summary" padding="lg">
          <div class="space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Total Revenue</span>
              <span class="font-bold text-green-600">$210,500</span>
            </div>
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Total Expenses</span>
              <span class="font-bold text-red-600">$67,300</span>
            </div>
            <div class="flex justify-between items-center pb-2 border-b border-gray-200">
              <span class="text-sm text-gray-600">Outstanding Payments</span>
              <span class="font-bold text-red-600">$8,750</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Net Income</span>
              <span class="font-bold text-green-600">$143,200</span>
            </div>
          </div>
        </app-card>
      </section>

      <section class="space-y-6">
        <h2 class="text-2xl font-bold text-secondary">Report Types</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            class="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div class="text-3xl mb-3">📊</div>
            <h3 class="text-lg font-semibold text-secondary">Financial Report</h3>
            <p class="text-sm text-gray-600 mt-2">Income, expenses, and cash flow analysis</p>
            <button class="mt-4 text-primary hover:text-primary/80 font-medium text-sm">
              Generate Report →
            </button>
          </div>

          <div
            class="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div class="text-3xl mb-3">👥</div>
            <h3 class="text-lg font-semibold text-secondary">Resident Report</h3>
            <p class="text-sm text-gray-600 mt-2">Occupancy, demographics, and lease details</p>
            <button class="mt-4 text-primary hover:text-primary/80 font-medium text-sm">
              Generate Report →
            </button>
          </div>

          <div
            class="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div class="text-3xl mb-3">🔧</div>
            <h3 class="text-lg font-semibold text-secondary">Maintenance Report</h3>
            <p class="text-sm text-gray-600 mt-2">Work orders, costs, and provider performance</p>
            <button class="mt-4 text-primary hover:text-primary/80 font-medium text-sm">
              Generate Report →
            </button>
          </div>

          <div
            class="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div class="text-3xl mb-3">💰</div>
            <h3 class="text-lg font-semibold text-secondary">Payment Report</h3>
            <p class="text-sm text-gray-600 mt-2">Collections, delinquency, and payment trends</p>
            <button class="mt-4 text-primary hover:text-primary/80 font-medium text-sm">
              Generate Report →
            </button>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ReportsAnalyticsPage {
  revenueData: ChartData[] = [
    { label: 'July', value: 47000, color: '#0066cc' },
    { label: 'August', value: 48500, color: '#0066cc' },
    { label: 'September', value: 46200, color: '#0066cc' },
    { label: 'October', value: 49800, color: '#0066cc' },
    { label: 'November', value: 48900, color: '#0066cc' },
    { label: 'December', value: 50000, color: '#0066cc' },
  ];

  occupancyData: ChartData[] = [
    { label: 'July', value: 94, color: '#10b981' },
    { label: 'August', value: 95, color: '#10b981' },
    { label: 'September', value: 96, color: '#10b981' },
    { label: 'October', value: 97, color: '#10b981' },
    { label: 'November', value: 97, color: '#10b981' },
    { label: 'December', value: 97, color: '#10b981' },
  ];

  maintenanceCosts: ChartData[] = [
    { label: 'July', value: 4200, color: '#f59e0b' },
    { label: 'August', value: 3800, color: '#f59e0b' },
    { label: 'September', value: 5100, color: '#f59e0b' },
    { label: 'October', value: 3600, color: '#f59e0b' },
    { label: 'November', value: 4500, color: '#f59e0b' },
    { label: 'December', value: 4200, color: '#f59e0b' },
  ];

  paymentData: ChartData[] = [
    { label: 'Paid', value: 142, color: '#10b981' },
    { label: 'Pending', value: 2, color: '#f59e0b' },
    { label: 'Overdue', value: 1, color: '#ef4444' },
  ];
}
