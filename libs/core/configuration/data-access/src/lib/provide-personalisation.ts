import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { PersonalLoader } from './personal-loader';

/**
 * Loads what applies to whoever is looking, for the market on screen, and keeps
 * what they choose. The server waits for it, but only asks on behalf of the
 * cookie it got, and such a page is never kept for others.
 *
 * `GET /api/markets/<market>/personal` answers the `PersonalLayers`.
 */
export function providePersonalisation(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PersonalLoader,
    provideAppInitializer(() => {
      inject(PersonalLoader);
    }),
  ]);
}
