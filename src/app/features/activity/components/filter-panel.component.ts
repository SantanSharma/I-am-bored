import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivityFilter, ActivityType } from '../../../core/models/activity.model';

/**
 * Filter Panel Component
 * Provides UI controls for filtering activities by type and participants
 */
@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 md:p-6">
      <h3 class="text-base md:text-lg font-semibold text-gray-700 mb-4">Custom Filters</h3>
      
      <!-- Type Filter -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-600 mb-2">Activity Type</label>
        <div class="flex flex-wrap gap-2">
          <button
            *ngFor="let type of activityTypes"
            (click)="selectType(type)"
            [class.bg-gradient-to-r]="selectedType === type"
            [class.from-soft-blue]="selectedType === type"
            [class.to-soft-purple]="selectedType === type"
            [class.text-white]="selectedType === type"
            [class.bg-gray-100]="selectedType !== type"
            [class.text-gray-700]="selectedType !== type"
            class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:shadow-md transform hover:scale-105 capitalize border-2 border-transparent"
            [class.border-purple-400]="selectedType === type">
            {{ type }}
          </button>
          <button
            *ngIf="selectedType"
            (click)="clearType()"
            class="px-4 py-2 rounded-full text-sm font-medium bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-200">
            ✕ Clear
          </button>
        </div>
      </div>

      <!-- Participants Filter -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-600 mb-2">
          Participants: <span class="text-soft-blue font-bold">{{ selectedParticipants || 'Any' }}</span>
        </label>
        <div class="flex flex-wrap gap-2">
          <button
            *ngFor="let count of participantCounts"
            (click)="selectParticipants(count)"
            [class.bg-gradient-to-r]="selectedParticipants === count"
            [class.from-soft-pink]="selectedParticipants === count"
            [class.to-soft-purple]="selectedParticipants === count"
            [class.text-white]="selectedParticipants === count"
            [class.bg-gray-100]="selectedParticipants !== count"
            [class.text-gray-700]="selectedParticipants !== count"
            class="w-12 h-12 rounded-full text-sm font-bold transition-all duration-200 hover:shadow-md transform hover:scale-105 border-2 border-transparent"
            [class.border-pink-400]="selectedParticipants === count">
            {{ count }}
          </button>
          <button
            *ngIf="selectedParticipants"
            (click)="clearParticipants()"
            class="w-12 h-12 rounded-full text-sm font-medium bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-200">
            ✕
          </button>
        </div>
      </div>

      <!-- Apply Filter Button -->
      <button
        (click)="applyFilter()"
        [disabled]="!hasActiveFilters()"
        class="w-full px-6 py-4 bg-gradient-to-r from-soft-blue to-soft-purple text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2">
        <span>🔍</span>
        <span>Find Filtered Activities</span>
      </button>
    </div>
  `,
  styles: []
})
export class FilterPanelComponent {
  @Input() initialFilter?: ActivityFilter | null;
  @Output() filterApplied = new EventEmitter<ActivityFilter>();

  activityTypes: ActivityType[] = [
    'education',
    'recreational',
    'social',
    'charity',
    'cooking',
    'relaxation',
    'busywork'
  ];

  participantCounts: number[] = [1, 2, 3, 4, 5, 6, 8];

  selectedType: ActivityType | null = null;
  selectedParticipants: number | null = null;

  ngOnInit(): void {
    if (this.initialFilter) {
      this.selectedType = this.initialFilter.type || null;
      this.selectedParticipants = this.initialFilter.participants || null;
    }
  }

  selectType(type: ActivityType): void {
    this.selectedType = type;
  }

  clearType(): void {
    this.selectedType = null;
  }

  selectParticipants(count: number): void {
    this.selectedParticipants = count;
  }

  clearParticipants(): void {
    this.selectedParticipants = null;
  }

  hasActiveFilters(): boolean {
    return this.selectedType !== null || this.selectedParticipants !== null;
  }

  applyFilter(): void {
    const filter: ActivityFilter = {};
    
    if (this.selectedType) {
      filter.type = this.selectedType;
    }
    
    if (this.selectedParticipants) {
      filter.participants = this.selectedParticipants;
    }

    this.filterApplied.emit(filter);
  }
}
