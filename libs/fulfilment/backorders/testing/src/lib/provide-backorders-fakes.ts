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
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BackordersSeed {
  readonly orders?: readonly Order[];
  readonly purchaseOrders?: readonly PurchaseOrder[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBackordersFakes({ purchaseOrders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function provideBackordersFakes(
  seed: BackordersSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'fulfilment.backorders.view',
        'fulfilment.backorders.manage',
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
    provideOrderRepositoryFake(),
    providePurchaseOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
      inject(PurchaseOrderRepositoryFake).setPurchaseOrders(
        seed.purchaseOrders ?? purchaseOrderMother.list(5),
      );
    }),
  ]);
}
