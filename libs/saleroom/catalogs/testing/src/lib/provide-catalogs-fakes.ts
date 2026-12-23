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
import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { Lot } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CatalogsSeed {
  readonly auctionSales?: readonly AuctionSale[];
  readonly lots?: readonly Lot[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCatalogsFakes({ auctionSales: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AuctionSaleRepositoryFake).refuse(500)`.
 */
export function provideCatalogsFakes(
  seed: CatalogsSeed = {},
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
    provideAuctionSaleRepositoryFake(),
    provideLotRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AuctionSaleRepositoryFake).setAuctionSales(
        seed.auctionSales ?? auctionSaleMother.list(5),
      );
      inject(LotRepositoryFake).setLots(seed.lots ?? lotMother.list(5));
    }),
  ]);
}
