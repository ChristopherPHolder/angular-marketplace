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
import { Ticket } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  provideTicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  provideVenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { Venue } from '@marketplace/entities/venue/model';
import {
  VenueRepositoryFake,
  provideVenueRepositoryFake,
  venueMother,
} from '@marketplace/entities/venue/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface EventsSeed {
  readonly venueEvents?: readonly VenueEvent[];
  readonly venues?: readonly Venue[];
  readonly tickets?: readonly Ticket[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideEventsFakes({ venueEvents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(VenueEventRepositoryFake).refuse(500)`.
 */
export function provideEventsFakes(
  seed: EventsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['venues.events.view', 'venues.events.manage'],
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
    provideVenueRepositoryFake(),
    provideTicketRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(VenueEventRepositoryFake).setVenueEvents(
        seed.venueEvents ?? venueEventMother.list(5),
      );
      inject(VenueRepositoryFake).setVenues(seed.venues ?? venueMother.list(5));
      inject(TicketRepositoryFake).setTickets(
        seed.tickets ?? ticketMother.list(5),
      );
    }),
  ]);
}
