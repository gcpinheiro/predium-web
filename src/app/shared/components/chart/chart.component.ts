import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full h-64 bg-white rounded-lg border border-gray-200 p-6">
      <h3 *ngIf="title" class="text-lg font-semibold text-secondary mb-4">{{ title }}</h3>

      <div class="flex items-end gap-4 h-48">
        <div *ngFor="let item of data" class="flex flex-col items-center flex-1">
          <div
            [style.height]="(item.value / maxValue) * 160 + 'px'"
            [style.backgroundColor]="item.color || '#0066cc'"
            class="w-full rounded-t transition-all hover:opacity-80"
            [title]="item.label + ': ' + item.value"
          />
          <p class="text-xs text-gray-600 mt-2 text-center">{{ item.label }}</p>
          <p class="text-sm font-semibold text-secondary">{{ item.value }}</p>
        </div>
      </div>
    </div>
  `,
})
export class ChartComponent {
  @Input() title?: string;
  @Input() data: ChartData[] = [];

  get maxValue(): number {
    if (this.data.length === 0) return 100;
    return Math.max(...this.data.map((d) => d.value));
  }
}
