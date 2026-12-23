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
import { provideBidderRepositoryFake } from '@marketplace/entities/bidder/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Lot } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LiveSeed {
  readonly bids?: readonly Bid[];
  readonly lots?: readonly Lot[];
  readonly auctionSales?: readonly AuctionSale[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLiveFakes({ lots: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BidRepositoryFake).refuse(500)`.
 */
export function provideLiveFakes(seed: LiveSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['saleroom.live.view', 'saleroom.live.manage'],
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
    provideBidRepositoryFake(),
    provideLotRepositoryFake(),
    provideAuctionSaleRepositoryFake(),
    provideListingRepositoryFake(),
    provideConsignmentRepositoryFake(),
    provideUserRepositoryFake(),
    provideBidderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BidRepositoryFake).setBids(seed.bids ?? bidMother.list(5));
      inject(LotRepositoryFake).setLots(seed.lots ?? lotMother.list(5));
      inject(AuctionSaleRepositoryFake).setAuctionSales(
        seed.auctionSales ?? auctionSaleMother.list(5),
      );
    }),
  ]);
}
