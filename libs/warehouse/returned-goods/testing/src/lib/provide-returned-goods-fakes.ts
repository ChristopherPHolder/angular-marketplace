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
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { provideStoragePlaceRepositoryFake } from '@marketplace/entities/storage-place/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReturnedGoodsSeed {
  readonly claims?: readonly Claim[];
  readonly stockItems?: readonly StockItem[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReturnedGoodsFakes({ claims: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ClaimRepositoryFake).refuse(500)`.
 */
export function provideReturnedGoodsFakes(
  seed: ReturnedGoodsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'warehouse.returned-goods.view',
        'warehouse.returned-goods.manage',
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
    provideClaimRepositoryFake(),
    provideStockItemRepositoryFake(),
    provideStoragePlaceRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ClaimRepositoryFake).setClaims(seed.claims ?? claimMother.list(5));
      inject(StockItemRepositoryFake).setStockItems(
        seed.stockItems ?? stockItemMother.list(5),
      );
    }),
  ]);
}
