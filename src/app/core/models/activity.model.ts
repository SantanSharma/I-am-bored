/**
 * Represents an activity returned by the Bored API
 */
export interface Activity {
  activity: string;
  availability: number;
  type: ActivityType;
  participants: number;
  price: number;
  accessibility: string;
  duration: string;
  kidFriendly: boolean;
  link: string;
  key: string;
}

/**
 * Available activity types from the API
 */
export type ActivityType = 
  | 'education' 
  | 'recreational' 
  | 'social' 
  | 'charity' 
  | 'cooking' 
  | 'relaxation' 
  | 'busywork';

/**
 * Filter parameters for activity search
 */
export interface ActivityFilter {
  type?: ActivityType;
  participants?: number;
}

/**
 * User-friendly presets that map to filters
 */
export interface ActivityPreset {
  id: string;
  label: string;
  icon: string;
  filter: ActivityFilter;
}

/**
 * UI state for the activity feature
 */
export interface ActivityState {
  loading: boolean;
  error: string | null;
  activities: Activity[];
  selectedActivity: Activity | null;
}
