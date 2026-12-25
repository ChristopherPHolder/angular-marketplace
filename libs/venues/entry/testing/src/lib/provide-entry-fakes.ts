import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Ticket } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  provideTicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { provideVenueEventRepositoryFake } from '@marketplace/entities/venue-event/testing';
import { provideVenueRepositoryFake } from '@marketplace/entities/venue/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface EntrySeed {
  readonly tickets?: readonly Ticket[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideEntryFakes({ tickets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TicketRepositoryFake).refuse(500)`.
 */
export function provideEntryFakes(seed: EntrySeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['venues.entry.view', 'venues.entry.manage'],
    }),
    provideApiClientFake(),
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideTicketRepositoryFake(),
    provideVenueEventRepositoryFake(),
    provideVenueRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TicketRepositoryFake).set(seed.tickets ?? ticketMother.list(5));
    }),
  ]);
}
