import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Empty State Component
 * Displays when no activities match the selected filters
 */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-3xl shadow-lg p-12 text-center">
      <div class="text-8xl mb-4">🤷</div>
      <h3 class="text-2xl font-bold text-gray-800 mb-2">No Activities Found</h3>
      <p class="text-gray-600 text-lg">Try adjusting your filters or pick a different preset!</p>
    </div>
  `,
  styles: []
})
export class EmptyStateComponent {}
