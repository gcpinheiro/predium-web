import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="fixed top-0 left-64 right-0 bg-white border-b border-gray-200 shadow-sm z-40">
      <div class="flex items-center justify-between px-8 py-4">
        <div>
          <h1 class="text-2xl font-bold text-secondary">{{ title }}</h1>
          <p *ngIf="subtitle" class="text-sm text-gray-600">{{ subtitle }}</p>
        </div>

        <div class="flex items-center gap-4">
          <div class="relative">
            <input
              type="text"
              placeholder="Search..."
              class="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div class="flex items-center gap-3 pl-4 border-l border-gray-200">
            <button class="text-gray-600 hover:text-gray-900 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>

            <div
              class="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:bg-primary/90 transition-colors"
            >
              U
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  @Input() title: string = 'Dashboard';
  @Input() subtitle?: string;
}
