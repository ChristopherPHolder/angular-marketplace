import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Requisition } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RequisitionsSeed {
  readonly requisitions?: readonly Requisition[];
  readonly listings?: readonly Listing[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRequisitionsFakes({ requisitions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RequisitionRepositoryFake).refuse(500)`.
 */
export function provideRequisitionsFakes(
  seed: RequisitionsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideRequisitionRepositoryFake(),
    provideListingRepositoryFake(),
    provideCompanyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RequisitionRepositoryFake).setRequisitions(
        seed.requisitions ?? requisitionMother.list(5),
      );
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
    }),
  ]);
}
