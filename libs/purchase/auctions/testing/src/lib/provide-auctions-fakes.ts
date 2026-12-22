import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Bid } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  bidMother,
  provideBidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AuctionsSeed {
  readonly bids?: readonly Bid[];
  readonly listings?: readonly Listing[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAuctionsFakes({ bids: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BidRepositoryFake).refuse(500)`.
 */
export function provideAuctionsFakes(
  seed: AuctionsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideBidRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BidRepositoryFake).setBids(seed.bids ?? bidMother.list(5));
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
    }),
  ]);
}
