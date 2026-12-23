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
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceRepositoryFake,
  provideSupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CostInputsSeed {
  readonly items?: readonly Item[];
  readonly supplierPrices?: readonly SupplierPrice[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCostInputsFakes({ items: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ItemRepositoryFake).refuse(500)`.
 */
export function provideCostInputsFakes(
  seed: CostInputsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'contract-pricing.cost-inputs.view',
        'contract-pricing.cost-inputs.manage',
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
    provideItemRepositoryFake(),
    provideSupplierPriceRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
      inject(SupplierPriceRepositoryFake).setSupplierPrices(
        seed.supplierPrices ?? supplierPriceMother.list(5),
      );
    }),
  ]);
}
