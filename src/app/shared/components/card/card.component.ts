import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getCardClasses()">
      <div *ngIf="title" class="mb-4">
        <h3 class="text-lg font-semibold text-secondary">{{ title }}</h3>
        <p *ngIf="description" class="text-sm text-gray-600 mt-1">{{ description }}</p>
      </div>
      <ng-content />
    </div>
  `,
})
export class CardComponent {
  @Input() title?: string;
  @Input() description?: string;
  @Input() padding: 'sm' | 'md' | 'lg' = 'md';

  getCardClasses(): string {
    const paddingClasses = {
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
    };

    return `bg-white rounded-md border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${paddingClasses[this.padding]}`;
  }
}
