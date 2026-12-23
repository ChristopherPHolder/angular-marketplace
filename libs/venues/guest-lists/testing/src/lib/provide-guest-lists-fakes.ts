import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideTicketRepositoryFake } from '@marketplace/entities/ticket/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  provideVenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { provideVenueRepositoryFake } from '@marketplace/entities/venue/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface GuestListsSeed {
  readonly venueEvents?: readonly VenueEvent[];
  readonly users?: readonly User[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideGuestListsFakes({ venueEvents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(VenueEventRepositoryFake).refuse(500)`.
 */
export function provideGuestListsFakes(
  seed: GuestListsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['venues.guest-lists.view', 'venues.guest-lists.manage'],
    }),
    provideApiClientFake(),
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideVenueEventRepositoryFake(),
    provideUserRepositoryFake(),
    provideVenueRepositoryFake(),
    provideTicketRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(VenueEventRepositoryFake).setVenueEvents(
        seed.venueEvents ?? venueEventMother.list(5),
      );
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
    }),
  ]);
}
