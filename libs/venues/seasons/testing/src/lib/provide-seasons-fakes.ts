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
import { Season } from '@marketplace/entities/season/model';
import {
  SeasonRepositoryFake,
  provideSeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';
import { Ticket } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  provideTicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { provideVenueEventRepositoryFake } from '@marketplace/entities/venue-event/testing';
import { provideVenueRepositoryFake } from '@marketplace/entities/venue/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SeasonsSeed {
  readonly seasons?: readonly Season[];
  readonly tickets?: readonly Ticket[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSeasonsFakes({ seasons: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SeasonRepositoryFake).refuse(500)`.
 */
export function provideSeasonsFakes(
  seed: SeasonsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['venues.seasons.view', 'venues.seasons.manage'],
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
    provideSeasonRepositoryFake(),
    provideTicketRepositoryFake(),
    provideVenueEventRepositoryFake(),
    provideVenueRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SeasonRepositoryFake).setSeasons(
        seed.seasons ?? seasonMother.list(5),
      );
      inject(TicketRepositoryFake).setTickets(
        seed.tickets ?? ticketMother.list(5),
      );
    }),
  ]);
}
