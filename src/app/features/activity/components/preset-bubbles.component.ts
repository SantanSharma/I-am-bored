import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityPreset } from '../../../core/models/activity.model';

/**
 * Preset Bubbles Component
 * Displays user-friendly preset buttons for quick activity filtering
 */
@Component({
  selector: 'app-preset-bubbles',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid grid-cols-2 gap-2 md:gap-3">
      <button
        *ngFor="let preset of presets"
        (click)="onPresetSelect(preset)"
        class="px-4 py-3 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-medium text-gray-700 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 border-2 border-transparent hover:border-purple-300 flex flex-col items-center gap-1 text-sm">
        <span class="text-2xl">{{ preset.icon }}</span>
        <span>{{ preset.label }}</span>
      </button>
    </div>
  `,
  styles: []
})
export class PresetBubblesComponent {
  @Output() presetSelected = new EventEmitter<ActivityPreset>();

  /**
   * Predefined presets mapping user-friendly labels to API filters
   * Solo: 1 participant
   * Group: 4+ participants
   * Indoor: relaxation, education, cooking, busywork
   * Outdoor: recreational, social
   */
  presets: ActivityPreset[] = [
    {
      id: 'solo',
      label: 'Solo',
      icon: '🧘',
      filter: { participants: 1 }
    },
    {
      id: 'group',
      label: 'Group',
      icon: '👥',
      filter: { participants: 4 }
    },
    {
      id: 'indoor',
      label: 'Indoor',
      icon: '🏠',
      filter: { type: 'relaxation' }
    },
    {
      id: 'outdoor',
      label: 'Outdoor',
      icon: '🌳',
      filter: { type: 'recreational' }
    }
  ];

  onPresetSelect(preset: ActivityPreset): void {
    this.presetSelected.emit(preset);
  }
}
