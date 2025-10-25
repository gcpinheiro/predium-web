import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [class]="getButtonClasses()"
      (click)="onClick()"
    >
      <ng-content />
    </button>
  `,
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() disabled = false;
  @Input() fullWidth = false;

  getButtonClasses(): string {
    const baseClasses =
      'font-semibold rounded-2xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variantClasses = {
      primary:
        'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary disabled:bg-gray-300 disabled:text-gray-500',
      secondary:
        'bg-secondary text-white hover:bg-secondary/90 focus:ring-secondary disabled:bg-gray-300 disabled:text-gray-500',
      outline:
        'border-2 border-primary text-primary hover:bg-primary/5 focus:ring-primary disabled:border-gray-300 disabled:text-gray-300',
      ghost:
        'text-secondary hover:bg-gray-100 focus:ring-secondary disabled:text-gray-300',
    };

    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2.5 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    return `${baseClasses} ${variantClasses[this.variant]} ${sizeClasses[this.size]} ${this.fullWidth ? 'w-full' : ''}`.trim();
  }

  onClick(): void {
    // Event handling can be done via (click) on the parent
  }
}
