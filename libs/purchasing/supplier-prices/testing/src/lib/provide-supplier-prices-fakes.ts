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
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceRepositoryFake,
  provideSupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import { Supplier } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SupplierPricesSeed {
  readonly supplierPrices?: readonly SupplierPrice[];
  readonly suppliers?: readonly Supplier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSupplierPricesFakes({ supplierPrices: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SupplierPriceRepositoryFake).refuse(500)`.
 */
export function provideSupplierPricesFakes(
  seed: SupplierPricesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'purchasing.supplier-prices.view',
        'purchasing.supplier-prices.manage',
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
    provideSupplierPriceRepositoryFake(),
    provideSupplierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SupplierPriceRepositoryFake).setSupplierPrices(
        seed.supplierPrices ?? supplierPriceMother.list(5),
      );
      inject(SupplierRepositoryFake).setSuppliers(
        seed.suppliers ?? supplierMother.list(5),
      );
    }),
  ]);
}
