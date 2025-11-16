import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Activity } from '../../../core/models/activity.model';

/**
 * Activity Card Component
 * Displays activity details in a card format with a refresh button
 */
@Component({
  selector: 'app-activity-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-3xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow duration-300 animate-fadeIn">
      <!-- Activity Name -->
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
        {{ activity.activity }}
      </h2>

      <!-- Type Badge -->
      <div class="flex flex-wrap gap-2 mb-4">
        <span class="px-4 py-1.5 bg-gradient-to-r from-purple-400 to-pink-400 text-white text-sm font-medium rounded-full">
          {{ activity.type }}
        </span>
        <span *ngIf="activity.kidFriendly" 
              class="px-4 py-1.5 bg-gradient-to-r from-green-400 to-blue-400 text-white text-sm font-medium rounded-full">
          👶 Kid Friendly
        </span>
      </div>

      <!-- Details Grid -->
      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="flex items-center gap-2">
          <span class="text-2xl">👥</span>
          <div>
            <p class="text-xs text-gray-500">Participants</p>
            <p class="font-semibold text-gray-800">{{ activity.participants }}</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-2xl">⏱️</span>
          <div>
            <p class="text-xs text-gray-500">Duration</p>
            <p class="font-semibold text-gray-800">{{ activity.duration }}</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-2xl">💰</span>
          <div>
            <p class="text-xs text-gray-500">Price</p>
            <p class="font-semibold text-gray-800">{{ getPriceLabel(activity.price) }}</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-2xl">♿</span>
          <div>
            <p class="text-xs text-gray-500">Accessibility</p>
            <p class="font-semibold text-gray-800 text-sm">{{ activity.accessibility }}</p>
          </div>
        </div>
      </div>

      <!-- Link if available -->
      <div *ngIf="activity.link" class="mb-4">
        <a [href]="activity.link" 
           target="_blank" 
           rel="noopener noreferrer"
           class="text-soft-blue hover:text-soft-purple underline text-sm flex items-center gap-1">
          Learn more 🔗
        </a>
      </div>

      <!-- Refresh Button -->
      <button 
        (click)="onRefresh()"
        class="w-full mt-4 px-6 py-3 bg-gradient-to-r from-soft-blue to-soft-purple text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2">
        <span>🔄</span>
        <span>Find Similar Activity</span>
      </button>
    </div>
  `,
  styles: [`
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fadeIn {
      animation: fadeIn 0.3s ease-out;
    }
  `]
})
export class ActivityCardComponent {
  @Input({ required: true }) activity!: Activity;
  @Output() refresh = new EventEmitter<void>();

  onRefresh(): void {
    this.refresh.emit();
  }

  getPriceLabel(price: number): string {
    if (price === 0) return 'Free';
    if (price < 0.3) return 'Low';
    if (price < 0.7) return 'Medium';
    return 'High';
  }
}
