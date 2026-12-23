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
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SplitsSeed {
  readonly orders?: readonly Order[];
  readonly shipments?: readonly Shipment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSplitsFakes({ shipments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function provideSplitsFakes(
  seed: SplitsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['fulfilment.splits.view', 'fulfilment.splits.manage'],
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
    provideShipmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
      inject(ShipmentRepositoryFake).setShipments(
        seed.shipments ?? shipmentMother.list(5),
      );
    }),
  ]);
}
