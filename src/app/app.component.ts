import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivityService } from './core/services/activity.service';
import { Activity, ActivityFilter, ActivityPreset } from './core/models/activity.model';
import { ActivityCardComponent } from './features/activity/components/activity-card.component';
import { FilterPanelComponent } from './features/activity/components/filter-panel.component';
import { PresetBubblesComponent } from './features/activity/components/preset-bubbles.component';
import { LoadingSkeletonComponent } from './features/activity/components/loading-skeleton.component';
import { ErrorMessageComponent } from './features/activity/components/error-message.component';
import { EmptyStateComponent } from './features/activity/components/empty-state.component';

/**
 * Main App Component
 * Orchestrates the Random Activity Generator application
 * Manages state for loading, errors, and activities
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ActivityCardComponent,
    FilterPanelComponent,
    PresetBubblesComponent,
    LoadingSkeletonComponent,
    ErrorMessageComponent,
    EmptyStateComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // UI State signals for reactive updates
  loading = signal(false);
  error = signal<string | null>(null);
  activities = signal<Activity[]>([]);
  currentFilter = signal<ActivityFilter | null>(null);
  showFilters = signal(false);

  constructor(
    private activityService: ActivityService
  ) {
    // Use takeUntilDestroyed for automatic cleanup
    takeUntilDestroyed();
  }

  /**
   * Fetch a random activity from the API
   * Called when user clicks "I'm bored, surprise me!" button
   */
  getRandomActivity(): void {
    this.loading.set(true);
    this.error.set(null);
    this.activities.set([]);
    this.currentFilter.set(null);

    this.activityService.getRandomActivity().subscribe({
      next: (activity) => {
        this.activities.set([activity]);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    });
  }

  /**
   * Fetch activities based on selected preset
   * Maps preset to filter and fetches matching activities
   */
  onPresetSelected(preset: ActivityPreset): void {
    this.currentFilter.set(preset.filter);
    this.getFilteredActivities(preset.filter);
  }

  /**
   * Fetch activities based on custom filters
   * Called when user applies filters from the filter panel
   */
  onFilterApplied(filter: ActivityFilter): void {
    this.currentFilter.set(filter);
    this.getFilteredActivities(filter);
  }

  /**
   * Fetch filtered activities from the API
   * Handles loading state, success, and error cases
   */
  private getFilteredActivities(filter: ActivityFilter): void {
    this.loading.set(true);
    this.error.set(null);
    this.activities.set([]);

    this.activityService.getFilteredActivities(filter).subscribe({
      next: (activities) => {
        this.activities.set(activities);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    });
  }

  /**
   * Refresh the current view
   * Either gets a new random activity or re-applies current filter
   */
  onRefresh(): void {
    const filter = this.currentFilter();
    if (filter) {
      this.getFilteredActivities(filter);
    } else {
      this.getRandomActivity();
    }
  }

  /**
   * Toggle filter panel visibility
   */
  toggleFilters(): void {
    this.showFilters.set(!this.showFilters());
  }

  /**
   * TrackBy function for ngFor to improve performance
   */
  trackByKey(index: number, activity: Activity): string {
    return activity.key;
  }
}
