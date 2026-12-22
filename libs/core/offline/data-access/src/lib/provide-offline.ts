import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { OfflineQueue } from '@marketplace/core/offline/util';
import { RetryingQueue } from './retrying-queue';

export function provideOffline(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RetryingQueue,
    { provide: OfflineQueue, useExisting: RetryingQueue },
  ]);
}
