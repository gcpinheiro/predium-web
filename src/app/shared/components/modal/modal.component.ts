import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 z-50 flex items-center justify-center">
      <div
        class="fixed inset-0 bg-black/50 transition-opacity"
        (click)="onBackdropClick()"
      />
      <div class="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div class="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 class="text-xl font-semibold text-secondary">{{ title }}</h2>
          <button
            (click)="close()"
            class="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close modal"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-6">
          <ng-content />
        </div>

        <div class="flex justify-end gap-3 p-6 border-t border-gray-200">
          <app-button
            variant="ghost"
            size="md"
            (click)="close()"
          >
            Cancel
          </app-button>
          <app-button
            variant="primary"
            size="md"
            (click)="onConfirm()"
          >
            {{ confirmText }}
          </app-button>
        </div>
      </div>
    </div>
  `,
})
export class ModalComponent {
  @Input() isOpen = false;
  @Input() title = 'Dialog';
  @Input() confirmText = 'Confirm';
  @Input() closeOnBackdrop = true;
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();

  close(): void {
    this.isOpen = false;
    this.closed.emit();
  }

  onBackdropClick(): void {
    if (this.closeOnBackdrop) {
      this.close();
    }
  }

  onConfirm(): void {
    this.confirmed.emit();
    this.close();
  }
}
