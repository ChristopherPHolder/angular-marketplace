import { DOCUMENT, Service, inject, signal } from '@angular/core';
import { Coordinates } from '@marketplace/toolkit/geometry';

export type PositionState = 'unknown' | 'asking' | 'known' | 'refused';

/** Where somebody is, once they ask for results nearby. Never by itself. */
@Service()
export class OwnPosition {
  private readonly browser = inject(DOCUMENT).defaultView?.navigator;
  private readonly found = signal<Coordinates | undefined>(undefined);
  private readonly now = signal<PositionState>('unknown');

  readonly coordinates = this.found.asReadonly();
  readonly state = this.now.asReadonly();

  /** Call this after a click: the browser asks for permission. */
  ask(): Promise<Coordinates | undefined> {
    const geolocation = this.browser?.geolocation;
    if (!geolocation) {
      this.now.set('refused');
      return Promise.resolve(undefined);
    }
    this.now.set('asking');
    return new Promise((resolve) => {
      geolocation.getCurrentPosition(
        ({ coords: { latitude, longitude } }) => {
          this.found.set({ latitude, longitude });
          this.now.set('known');
          resolve({ latitude, longitude });
        },
        () => {
          this.now.set('refused');
          resolve(undefined);
        },
        { maximumAge: 5 * 60_000, timeout: 10_000 },
      );
    });
  }
}
