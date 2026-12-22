import {
  DestroyRef,
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Tracker, pathOf } from '@marketplace/core/tracking/util';
import { BeaconTracker } from './beacon-tracker';

/** Sends events to the backend, and tracks every page that opens. */
export function provideTracking(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BeaconTracker,
    { provide: Tracker, useExisting: BeaconTracker },
    provideEnvironmentInitializer(trackPages),
  ]);
}

function trackPages(): void {
  const tracker = inject(Tracker);
  let last: string | undefined;
  inject(Router)
    .events.pipe(takeUntilDestroyed(inject(DestroyRef)))
    .subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      const path = pathOf(event.urlAfterRedirects);
      // Changing a filter changes the query, not the page.
      if (path !== last) tracker.track({ type: 'page-view', path });
      last = path;
    });
}
