import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { TrackedEvent, Tracker } from '@marketplace/core/tracking/util';

/** Sends nothing, and shows what would have been sent. */
@Service({ autoProvided: false })
export class TrackerFake extends Tracker {
  private readonly all = signal<readonly TrackedEvent[]>([]);

  /** Oldest first. */
  readonly events = this.all.asReadonly();

  track(event: TrackedEvent): void {
    this.all.update((all) => [...all, event]);
  }
}

export function provideTrackerFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TrackerFake,
    { provide: Tracker, useExisting: TrackerFake },
  ]);
}
