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
import { StockMovement } from '@marketplace/entities/stock-movement/model';
import {
  StockMovementRepositoryFake,
  provideStockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BatchTracingSeed {
  readonly stockMovements?: readonly StockMovement[];
  readonly items?: readonly Item[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBatchTracingFakes({ stockMovements: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StockMovementRepositoryFake).refuse(500)`.
 */
export function provideBatchTracingFakes(
  seed: BatchTracingSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'quality.batch-tracing.view',
        'quality.batch-tracing.manage',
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
    provideStockMovementRepositoryFake(),
    provideItemRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StockMovementRepositoryFake).setStockMovements(
        seed.stockMovements ?? stockMovementMother.list(5),
      );
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
    }),
  ]);
}
