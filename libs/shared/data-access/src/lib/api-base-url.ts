import { InjectionToken } from '@angular/core';

/** Where the API is served from. Placeholder until there is a backend. */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => '/api',
});
