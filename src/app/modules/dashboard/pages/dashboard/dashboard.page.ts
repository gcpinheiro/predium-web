import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CardComponent,
  ChartComponent,
  ChartData,
  BadgeComponent,
} from '../../../../shared/components/index';

interface MetricCard {
  title: string;
  value: number | string;
  subtitle: string;
  trend?: { value: number; positive: boolean };
  icon: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardComponent, ChartComponent, BadgeComponent],
  template: `
    <div class="space-y-8">
      <section class="space-y-2">
        <h1 class="text-3xl font-bold text-secondary">Dashboard</h1>
        <p class="text-gray-600">Welcome back! Here's your condominium overview.</p>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          *ngFor="let metric of metrics"
          class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">{{ metric.title }}</p>
              <p class="text-3xl font-bold text-secondary mt-2">{{ metric.value }}</p>
              <p class="text-xs text-gray-500 mt-1">{{ metric.subtitle }}</p>
            </div>
            <div class="text-3xl">{{ metric.icon }}</div>
          </div>
          <div *ngIf="metric.trend" class="mt-4">
            <app-badge [variant]="metric.trend.positive ? 'success' : 'danger'" size="sm">
              <span *ngIf="metric.trend.positive">↑</span>
              <span *ngIf="!metric.trend.positive">↓</span>
              {{ metric.trend.value }}% vs last month
            </app-badge>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card title="Revenue Trend" description="Monthly revenue comparison">
          <app-chart [data]="revenueData" />
        </app-card>

        <app-card title="Maintenance Requests" description="Status distribution">
          <app-chart [data]="maintenanceData" />
        </app-card>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <app-card title="Recent Activities" padding="md">
          <div class="space-y-3">
            <div
              *ngFor="let activity of activities"
              class="flex gap-3 pb-3 border-b border-gray-200 last:border-0 last:pb-0"
            >
              <div class="text-2xl flex-shrink-0">{{ activity.icon }}</div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-secondary">{{ activity.title }}</p>
                <p class="text-xs text-gray-500 mt-0.5">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </app-card>

        <app-card title="Pending Payments" padding="md">
          <div class="space-y-3">
            <div
              *ngFor="let payment of pendingPayments"
              class="flex justify-between items-center pb-3 border-b border-gray-200 last:border-0 last:pb-0"
            >
              <div>
                <p class="text-sm font-medium text-secondary">{{ payment.unit }}</p>
                <p class="text-xs text-gray-500 mt-0.5">Due: {{ payment.dueDate }}</p>
              </div>
              <p class="font-semibold text-red-600">{{ payment.amount }}</p>
            </div>
          </div>
        </app-card>

        <app-card title="Residents Status" padding="md">
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Total Residents</span>
              <span class="font-bold text-lg text-secondary">{{ residentStats.total }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Active Leases</span>
              <span class="font-bold text-lg text-green-600">{{ residentStats.active }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Vacant Units</span>
              <span class="font-bold text-lg text-yellow-600">{{ residentStats.vacant }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Pending Approval</span>
              <span class="font-bold text-lg text-blue-600">{{ residentStats.pending }}</span>
            </div>
          </div>
        </app-card>
      </section>
    </div>
  `,
})
export class DashboardPage {
  metrics: MetricCard[] = [
    {
      title: 'Active Residents',
      value: 145,
      subtitle: 'Across all units',
      icon: '👥',
      trend: { value: 5, positive: true },
    },
    {
      title: 'Open Tickets',
      value: 12,
      subtitle: 'Pending resolution',
      icon: '🎫',
      trend: { value: 2, positive: false },
    },
    {
      title: 'Pending Payments',
      value: '$24,500',
      subtitle: 'Outstanding balance',
      icon: '💰',
      trend: { value: 8, positive: false },
    },
    {
      title: 'Recent Communications',
      value: 8,
      subtitle: 'Unread notices',
      icon: '💬',
      trend: { value: 3, positive: true },
    },
  ];

  revenueData: ChartData[] = [
    { label: 'Jan', value: 45000, color: '#0066cc' },
    { label: 'Feb', value: 52000, color: '#0066cc' },
    { label: 'Mar', value: 48000, color: '#0066cc' },
    { label: 'Apr', value: 61000, color: '#0066cc' },
    { label: 'May', value: 55000, color: '#0066cc' },
  ];

  maintenanceData: ChartData[] = [
    { label: 'Completed', value: 45, color: '#10b981' },
    { label: 'In Progress', value: 12, color: '#f59e0b' },
    { label: 'Pending', value: 8, color: '#ef4444' },
  ];

  activities = [
    { icon: '🔧', title: 'Maintenance scheduled', time: '2 hours ago' },
    { icon: '📝', title: 'New notice posted', time: '5 hours ago' },
    { icon: '👤', title: 'New resident registered', time: '1 day ago' },
    { icon: '💳', title: 'Payment received', time: '1 day ago' },
  ];

  pendingPayments = [
    { unit: 'Unit 101', amount: '$450.00', dueDate: 'Dec 5, 2024' },
    { unit: 'Unit 205', amount: '$800.00', dueDate: 'Dec 10, 2024' },
    { unit: 'Unit 312', amount: '$600.00', dueDate: 'Dec 15, 2024' },
  ];

  residentStats = {
    total: 145,
    active: 138,
    vacant: 5,
    pending: 2,
  };
}
