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
import { Requisition } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SpareSuppliesSeed {
  readonly stockItems?: readonly StockItem[];
  readonly requisitions?: readonly Requisition[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSpareSuppliesFakes({ requisitions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StockItemRepositoryFake).refuse(500)`.
 */
export function provideSpareSuppliesFakes(
  seed: SpareSuppliesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'facilities.spare-supplies.view',
        'facilities.spare-supplies.manage',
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
    provideStockItemRepositoryFake(),
    provideRequisitionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StockItemRepositoryFake).setStockItems(
        seed.stockItems ?? stockItemMother.list(5),
      );
      inject(RequisitionRepositoryFake).setRequisitions(
        seed.requisitions ?? requisitionMother.list(5),
      );
    }),
  ]);
}
