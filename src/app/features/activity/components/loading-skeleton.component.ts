import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Loading Skeleton Component
 * Displays a shimmer loading effect while activities are being fetched
 */
@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-3xl shadow-lg p-6 md:p-8 animate-pulse">
      <div class="h-8 bg-gray-200 rounded-full w-3/4 mb-4"></div>
      <div class="flex gap-2 mb-4">
        <div class="h-6 bg-gray-200 rounded-full w-24"></div>
        <div class="h-6 bg-gray-200 rounded-full w-28"></div>
      </div>
      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="h-12 bg-gray-200 rounded-lg"></div>
        <div class="h-12 bg-gray-200 rounded-lg"></div>
        <div class="h-12 bg-gray-200 rounded-lg"></div>
        <div class="h-12 bg-gray-200 rounded-lg"></div>
      </div>
      <div class="h-12 bg-gray-200 rounded-full w-full"></div>
    </div>
  `,
  styles: []
})
export class LoadingSkeletonComponent {}
