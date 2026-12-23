import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { WAITING_LOOK } from '@marketplace/design-system/skeleton';
import { waiting } from './waiting';

/** Everything that loads looks the way the market chose. No page has to know. */
export function provideWaiting(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: WAITING_LOOK,
      useFactory: () => {
        const interactions = inject(Interactions);
        return () => interactions.choice(waiting);
      },
    },
  ]);
}
