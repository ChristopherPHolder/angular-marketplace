import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Ticket } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  providePlaceHoldsFake,
  provideTicketRepositoryFake,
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
export interface VenuesSeed {
  readonly venues?: readonly Venue[];
  readonly events?: readonly VenueEvent[];
  /** None, unless a test says otherwise. */
  readonly tickets?: readonly Ticket[];
  /** What the person may do. Everything about halls and events without it. */
  readonly permissions?: readonly string[];
}

const DOMAINS = [
  'home',
  'events',
  'halls',
  'price-plans',
  'holds',
  'guest-lists',
  'box-office',
  'entry',
  'programs',
  'speakers',
  'crew',
  'exhibitors',
  'seasons',
];
/** Whoever runs the house. */
const ALL = DOMAINS.flatMap((domain) => [
  `venues.${domain}.view`,
  `venues.${domain}.manage`,
]);

/**
 * A house with halls and events that lives in memory, for every domain of
 * `venues`: `providers: [provideVenuesFakes({ venues: [] })]`.
 */
export function provideVenuesFakes(
  seed: VenuesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideRouter([]),
    provideMarket({
      market: 'encore',
      name: 'Encore',
      modules: DOMAINS.map((domain) => `venues/${domain}`),
    }),
    provideSignedInUser({
      id: 'demo:3',
      name: 'Robin Staff',
      permissions: seed.permissions ?? ALL,
    }),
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
    provideVenueRepositoryFake(),
    provideVenueEventRepositoryFake(),
    provideTicketRepositoryFake(),
    providePlaceHoldsFake(),
    provideBrowserStorageFake(),
    provideEnvironmentInitializer(() => {
      inject(VenueRepositoryFake).setVenues(seed.venues ?? venueMother.list(3));
      inject(VenueEventRepositoryFake).setVenueEvents(
        seed.events ?? venueEventMother.list(4),
      );
      inject(TicketRepositoryFake).setTickets(seed.tickets ?? []);
    }),
  ]);
}
