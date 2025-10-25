import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  sortable?: boolean;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr class="bg-gray-50 border-b border-gray-200">
            <th
              *ngFor="let column of columns"
              [style.width]="column.width"
              class="px-6 py-3 text-left text-sm font-semibold text-secondary"
            >
              {{ column.label }}
              <span
                *ngIf="column.sortable"
                class="ml-2 cursor-pointer text-gray-400 hover:text-gray-600"
              >
                ↕
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            *ngFor="let row of data; let i = index"
            class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
            [class.bg-gray-25]="i % 2 === 0"
          >
            <td
              *ngFor="let column of columns"
              [style.width]="column.width"
              class="px-6 py-3 text-sm text-gray-700"
            >
              {{ row[column.key] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
}
