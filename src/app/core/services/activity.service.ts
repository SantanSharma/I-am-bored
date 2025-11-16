import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Activity, ActivityFilter } from '../models/activity.model';

/**
 * Service to interact with the Bored API
 * Provides methods to fetch random activities and filtered activities
 */
@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  // Use proxy to avoid CORS issues
  private readonly API_BASE_URL = '/api';

  constructor(private http: HttpClient) {}

  /**
   * Fetch a random activity from the API
   * @returns Observable<Activity> - A single random activity
   */
  getRandomActivity(): Observable<Activity> {
    return this.http.get<Activity>(`${this.API_BASE_URL}/random`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Fetch filtered activities based on type and/or participants
   * @param filter - Object containing optional type and participants filters
   * @returns Observable<Activity[]> - Array of matching activities
   */
  getFilteredActivities(filter: ActivityFilter): Observable<Activity[]> {
    let params = new HttpParams();
    
    if (filter.type) {
      params = params.set('type', filter.type);
    }
    
    if (filter.participants) {
      params = params.set('participants', filter.participants.toString());
    }

    return this.http.get<Activity[]>(`${this.API_BASE_URL}/filter`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Handle HTTP errors with user-friendly messages
   * @param error - The error response from the API
   * @returns Observable that emits an error
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'Oops! Something went wrong. Please try again.';
    
    if (error.status === 0) {
      errorMessage = 'Unable to connect to the server. Check your internet connection.';
    } else if (error.status === 404) {
      errorMessage = 'No activities found matching your criteria. Try different filters!';
    } else if (error.status === 429) {
      errorMessage = 'Whoa, slow down! Too many requests. Please wait a moment and try again. ⏳';
    } else if (error.status >= 500) {
      errorMessage = 'Server error. Please try again in a moment.';
    }
    
    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
