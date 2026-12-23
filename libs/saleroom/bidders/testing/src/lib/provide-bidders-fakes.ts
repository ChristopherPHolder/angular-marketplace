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
import { Bidder } from '@marketplace/entities/bidder/model';
import {
  BidderRepositoryFake,
  bidderMother,
  provideBidderRepositoryFake,
} from '@marketplace/entities/bidder/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BiddersSeed {
  readonly bidders?: readonly Bidder[];
  readonly auctionSales?: readonly AuctionSale[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBiddersFakes({ bidders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BidderRepositoryFake).refuse(500)`.
 */
export function provideBiddersFakes(
  seed: BiddersSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['saleroom.bidders.view', 'saleroom.bidders.manage'],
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
    provideBidderRepositoryFake(),
    provideAuctionSaleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BidderRepositoryFake).setBidders(
        seed.bidders ?? bidderMother.list(5),
      );
      inject(AuctionSaleRepositoryFake).setAuctionSales(
        seed.auctionSales ?? auctionSaleMother.list(5),
      );
    }),
  ]);
}
