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
import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { Bid } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  bidMother,
  provideBidRepositoryFake,
} from '@marketplace/entities/bid/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReverseAuctionsSeed {
  readonly auctionSales?: readonly AuctionSale[];
  readonly bids?: readonly Bid[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReverseAuctionsFakes({ auctionSales: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AuctionSaleRepositoryFake).refuse(500)`.
 */
export function provideReverseAuctionsFakes(
  seed: ReverseAuctionsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'sourcing.reverse-auctions.view',
        'sourcing.reverse-auctions.manage',
      ],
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
    provideAuctionSaleRepositoryFake(),
    provideBidRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AuctionSaleRepositoryFake).setAuctionSales(
        seed.auctionSales ?? auctionSaleMother.list(5),
      );
      inject(BidRepositoryFake).setBids(seed.bids ?? bidMother.list(5));
    }),
  ]);
}
