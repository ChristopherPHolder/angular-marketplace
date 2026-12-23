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
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { StockMovement } from '@marketplace/entities/stock-movement/model';
import {
  StockMovementRepositoryFake,
  provideStockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import { provideStoragePlaceRepositoryFake } from '@marketplace/entities/storage-place/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface MovementsSeed {
  readonly stockMovements?: readonly StockMovement[];
  readonly stockItems?: readonly StockItem[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideMovementsFakes({ stockMovements: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StockMovementRepositoryFake).refuse(500)`.
 */
export function provideMovementsFakes(
  seed: MovementsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['warehouse.movements.view', 'warehouse.movements.manage'],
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
    provideStockItemRepositoryFake(),
    provideStoragePlaceRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StockMovementRepositoryFake).setStockMovements(
        seed.stockMovements ?? stockMovementMother.list(5),
      );
      inject(StockItemRepositoryFake).setStockItems(
        seed.stockItems ?? stockItemMother.list(5),
      );
    }),
  ]);
}
