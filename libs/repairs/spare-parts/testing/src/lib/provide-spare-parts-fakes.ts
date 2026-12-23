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
import { Repair } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  provideRepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SparePartsSeed {
  readonly stockItems?: readonly StockItem[];
  readonly repairs?: readonly Repair[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSparePartsFakes({ stockItems: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StockItemRepositoryFake).refuse(500)`.
 */
export function provideSparePartsFakes(
  seed: SparePartsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['repairs.spare-parts.view', 'repairs.spare-parts.manage'],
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
    provideRepairRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StockItemRepositoryFake).setStockItems(
        seed.stockItems ?? stockItemMother.list(5),
      );
      inject(RepairRepositoryFake).setRepairs(
        seed.repairs ?? repairMother.list(5),
      );
    }),
  ]);
}
