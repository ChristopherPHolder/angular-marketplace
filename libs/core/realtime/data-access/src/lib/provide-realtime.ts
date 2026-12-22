import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { Realtime } from '@marketplace/core/realtime/util';
import { EventSourceRealtime } from './event-source-realtime';

/** Listens to `GET /api/events` as soon as something on the page wants to know. */
export function provideRealtime(): EnvironmentProviders {
  return makeEnvironmentProviders([
    EventSourceRealtime,
    { provide: Realtime, useExisting: EventSourceRealtime },
  ]);
}
