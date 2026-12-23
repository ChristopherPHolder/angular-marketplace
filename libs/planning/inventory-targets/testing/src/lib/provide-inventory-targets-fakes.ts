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
import { Goal } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
  provideGoalRepositoryFake,
} from '@marketplace/entities/goal/testing';
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface InventoryTargetsSeed {
  readonly stockItems?: readonly StockItem[];
  readonly goals?: readonly Goal[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideInventoryTargetsFakes({ goals: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StockItemRepositoryFake).refuse(500)`.
 */
export function provideInventoryTargetsFakes(
  seed: InventoryTargetsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'planning.inventory-targets.view',
        'planning.inventory-targets.manage',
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
    provideGoalRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StockItemRepositoryFake).setStockItems(
        seed.stockItems ?? stockItemMother.list(5),
      );
      inject(GoalRepositoryFake).setGoals(seed.goals ?? goalMother.list(5));
    }),
  ]);
}
