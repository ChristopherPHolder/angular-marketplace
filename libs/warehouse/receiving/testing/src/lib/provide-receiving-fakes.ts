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
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { provideStoragePlaceRepositoryFake } from '@marketplace/entities/storage-place/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReceivingSeed {
  readonly purchaseOrders?: readonly PurchaseOrder[];
  readonly stockItems?: readonly StockItem[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReceivingFakes({ purchaseOrders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PurchaseOrderRepositoryFake).refuse(500)`.
 */
export function provideReceivingFakes(
  seed: ReceivingSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['warehouse.receiving.view', 'warehouse.receiving.manage'],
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
    providePurchaseOrderRepositoryFake(),
    provideStockItemRepositoryFake(),
    provideStoragePlaceRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PurchaseOrderRepositoryFake).setPurchaseOrders(
        seed.purchaseOrders ?? purchaseOrderMother.list(5),
      );
      inject(StockItemRepositoryFake).setStockItems(
        seed.stockItems ?? stockItemMother.list(5),
      );
    }),
  ]);
}
