import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent, SidebarItem, HeaderComponent } from '../../components/index';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="flex h-screen bg-gray-100">
      <app-sidebar [items]="sidebarItems" />

      <div class="flex-1 flex flex-col ml-64">
        <app-header
          title="Dashboard"
          subtitle="Welcome to Predium Management System"
        />

        <main class="flex-1 overflow-auto pt-24 px-8 pb-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  sidebarItems: SidebarItem[] = [
    {
      icon: 'dashboard',
      label: 'Dashboard',
      route: '/dashboard',
      badge: 0,
    },
    {
      icon: 'condominiums',
      label: 'Condominiums',
      route: '/condominiums',
      badge: 0,
    },
    {
      icon: 'residents',
      label: 'Residents',
      route: '/residents',
      badge: 2,
    },
    {
      icon: 'finance',
      label: 'Finance',
      route: '/finance',
      badge: 3,
    },
    {
      icon: 'maintenance',
      label: 'Maintenance',
      route: '/maintenance',
      badge: 5,
    },
    {
      icon: 'communication',
      label: 'Communication',
      route: '/communication',
      badge: 8,
    },
    {
      icon: 'reservations',
      label: 'Reservations',
      route: '/reservations',
      badge: 0,
    },
    {
      icon: 'reports',
      label: 'Reports',
      route: '/reports',
      badge: 0,
    },
    {
      icon: 'settings',
      label: 'Settings',
      route: '/settings',
      badge: 0,
    },
  ];
}
