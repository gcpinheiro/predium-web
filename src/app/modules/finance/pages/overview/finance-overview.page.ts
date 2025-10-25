import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CardComponent,
  ChartComponent,
  ChartData,
  BadgeComponent,
  ButtonComponent,
  InputComponent,
} from '../../../../shared/components/index';

interface Payment {
  id: number;
  unit: string;
  resident: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'overdue' | 'pending';
}

@Component({
  selector: 'app-finance-overview',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    ChartComponent,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
  ],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Finance</h1>
          <p class="text-gray-600 mt-1">Manage revenue, expenses, and payments</p>
        </div>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Income</p>
          <p class="text-3xl font-bold text-green-600 mt-2">$47,500</p>
          <p class="text-xs text-gray-500 mt-1">Current month</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Expenses</p>
          <p class="text-3xl font-bold text-red-600 mt-2">$12,300</p>
          <p class="text-xs text-gray-500 mt-1">Current month</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Net Balance</p>
          <p class="text-3xl font-bold text-primary mt-2">$35,200</p>
          <p class="text-xs text-gray-500 mt-1">Current month</p>
        </div>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card title="Monthly Income Trend" description="Comparing last 5 months">
          <app-chart [data]="incomeData" />
        </app-card>

        <app-card title="Expense Breakdown" description="By category">
          <app-chart [data]="expenseData" />
        </app-card>
      </section>

      <section class="space-y-6">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold text-secondary">Pending Payments</h2>
          <app-button variant="primary" size="md"> Send Reminder </app-button>
        </div>

        <div class="flex gap-4 flex-col md:flex-row">
          <app-input type="text" placeholder="Search payments..." class="flex-1" />
          <select
            class="px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200">
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Unit</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Resident</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Amount</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Due Date</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Status</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr
                *ngFor="let payment of payments"
                class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <td class="px-6 py-3 text-sm text-gray-700 font-medium">{{ payment.unit }}</td>
                <td class="px-6 py-3 text-sm text-gray-700">{{ payment.resident }}</td>
                <td class="px-6 py-3 text-sm font-semibold text-secondary">
                  \${{ payment.amount }}
                </td>
                <td class="px-6 py-3 text-sm text-gray-700">{{ payment.dueDate }}</td>
                <td class="px-6 py-3 text-sm">
                  <app-badge [variant]="getPaymentVariant(payment.status)" size="sm">
                    {{ payment.status | uppercase }}
                  </app-badge>
                </td>
                <td class="px-6 py-3 text-sm">
                  <button class="text-primary hover:text-primary/80 font-medium">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="space-y-6">
        <h2 class="text-2xl font-bold text-secondary">Expense Management</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <app-card title="Maintenance" padding="md">
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Budget</span>
                <span class="font-semibold text-secondary">$5,000</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Spent</span>
                <span class="font-semibold text-secondary">$3,200</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div class="bg-primary h-2 rounded-full" style="width: 64%"></div>
              </div>
            </div>
          </app-card>

          <app-card title="Utilities" padding="md">
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Budget</span>
                <span class="font-semibold text-secondary">$3,000</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Spent</span>
                <span class="font-semibold text-secondary">$2,100</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div class="bg-primary h-2 rounded-full" style="width: 70%"></div>
              </div>
            </div>
          </app-card>

          <app-card title="Administration" padding="md">
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Budget</span>
                <span class="font-semibold text-secondary">$2,000</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Spent</span>
                <span class="font-semibold text-secondary">$2,000</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div class="bg-primary h-2 rounded-full" style="width: 100%"></div>
              </div>
            </div>
          </app-card>
        </div>
      </section>
    </div>
  `,
})
export class FinanceOverviewPage {
  incomeData: ChartData[] = [
    { label: 'Jan', value: 45000, color: '#0066cc' },
    { label: 'Feb', value: 47500, color: '#0066cc' },
    { label: 'Mar', value: 46000, color: '#0066cc' },
    { label: 'Apr', value: 48500, color: '#0066cc' },
    { label: 'May', value: 47500, color: '#0066cc' },
  ];

  expenseData: ChartData[] = [
    { label: 'Maintenance', value: 5200, color: '#ef4444' },
    { label: 'Utilities', value: 3100, color: '#f59e0b' },
    { label: 'Administration', value: 2000, color: '#3b82f6' },
    { label: 'Security', value: 2000, color: '#8b5cf6' },
  ];

  payments: Payment[] = [
    {
      id: 1,
      unit: 'Unit 101',
      resident: 'John Smith',
      amount: 1200,
      dueDate: '2024-12-05',
      status: 'pending',
    },
    {
      id: 2,
      unit: 'Unit 205',
      resident: 'Sarah Johnson',
      amount: 1800,
      dueDate: '2024-11-28',
      status: 'overdue',
    },
    {
      id: 3,
      unit: 'Unit 312',
      resident: 'Mike Davis',
      amount: 1500,
      dueDate: '2024-12-10',
      status: 'pending',
    },
    {
      id: 4,
      unit: 'Unit 107',
      resident: 'Emily Brown',
      amount: 2400,
      dueDate: '2024-11-15',
      status: 'overdue',
    },
    {
      id: 5,
      unit: 'Unit 220',
      resident: 'John Wilson',
      amount: 1200,
      dueDate: '2024-12-01',
      status: 'paid',
    },
  ];

  getPaymentVariant(status: string): any {
    const variants: { [key: string]: any } = {
      paid: 'success',
      pending: 'info',
      overdue: 'danger',
    };
    return variants[status] || 'secondary';
  }
}
