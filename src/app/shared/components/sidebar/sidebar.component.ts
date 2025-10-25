import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface SidebarItem {
  icon: string;
  label: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside
      class="fixed left-0 top-0 w-64 h-screen bg-secondary text-white shadow-lg overflow-y-auto"
    >
      <div class="p-6 border-b border-white/10">
        <h1 class="text-2xl font-bold">Predium</h1>
        <p class="text-sm text-gray-300">Condominium Management</p>
      </div>

      <nav class="p-4">
        <div *ngFor="let item of items" class="mb-2">
          <a
            [routerLink]="item.route"
            routerLinkActive="bg-white/10"
            [routerLinkActiveOptions]="{ exact: false }"
            class="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group"
          >
            <div class="flex items-center gap-3">
              <span class="text-xl">{{ getIcon(item.icon) }}</span>
              <span class="font-medium">{{ item.label }}</span>
            </div>
            <span
              *ngIf="item.badge && item.badge > 0"
              class="bg-accent text-white text-xs font-bold px-2 py-1 rounded-full"
            >
              {{ item.badge }}
            </span>
          </a>
        </div>
      </nav>

      <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
        <button
          class="w-full px-4 py-2.5 bg-accent hover:bg-accent/90 rounded-lg font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  @Input() items: SidebarItem[] = [];

  getIcon(iconName: string): string {
    const icons: { [key: string]: string } = {
      dashboard: '📊',
      condominiums: '🏢',
      finance: '💰',
      maintenance: '🔧',
      communication: '💬',
      reservations: '📅',
      residents: '👥',
      reports: '📈',
      settings: '⚙️',
    };
    return icons[iconName] || '•';
  }
}
