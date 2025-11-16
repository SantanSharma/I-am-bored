import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Error Message Component
 * Displays user-friendly error messages with retry functionality
 */
@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-3xl shadow-lg p-8 text-center">
      <div class="text-6xl mb-4">😔</div>
      <h3 class="text-xl font-semibold text-gray-800 mb-2">Oops!</h3>
      <p class="text-gray-600 mb-6">{{ message }}</p>
      <button 
        (click)="retry.emit()"
        class="px-8 py-3 bg-gradient-to-r from-soft-blue to-soft-purple text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200 inline-flex items-center gap-2">
        <span>🔄</span>
        <span>Try Again</span>
      </button>
    </div>
  `,
  styles: []
})
export class ErrorMessageComponent {
  @Input({ required: true }) message!: string;
  @Output() retry = new EventEmitter<void>();
}
