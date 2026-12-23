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

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SalesSeed {
  readonly auctionSales?: readonly AuctionSale[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSalesFakes({ auctionSales: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AuctionSaleRepositoryFake).refuse(500)`.
 */
export function provideSalesFakes(seed: SalesSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['saleroom.sales.view', 'saleroom.sales.manage'],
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
    provideEnvironmentInitializer(() => {
      inject(AuctionSaleRepositoryFake).setAuctionSales(
        seed.auctionSales ?? auctionSaleMother.list(5),
      );
    }),
  ]);
}
