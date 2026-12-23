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
import { Company } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { provideTicketRepositoryFake } from '@marketplace/entities/ticket/testing';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  provideVenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { provideVenueRepositoryFake } from '@marketplace/entities/venue/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ExhibitorsSeed {
  readonly companies?: readonly Company[];
  readonly venueEvents?: readonly VenueEvent[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideExhibitorsFakes({ companies: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CompanyRepositoryFake).refuse(500)`.
 */
export function provideExhibitorsFakes(
  seed: ExhibitorsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['venues.exhibitors.view', 'venues.exhibitors.manage'],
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
    provideCompanyRepositoryFake(),
    provideVenueEventRepositoryFake(),
    provideVenueRepositoryFake(),
    provideTicketRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CompanyRepositoryFake).setCompanies(
        seed.companies ?? companyMother.list(5),
      );
      inject(VenueEventRepositoryFake).setVenueEvents(
        seed.venueEvents ?? venueEventMother.list(5),
      );
    }),
  ]);
}
