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
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PickupsSeed {
  readonly shipments?: readonly Shipment[];
  readonly tasks?: readonly Task[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePickupsFakes({ shipments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ShipmentRepositoryFake).refuse(500)`.
 */
export function providePickupsFakes(
  seed: PickupsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'shipping-desk.pickups.view',
        'shipping-desk.pickups.manage',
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
    provideShipmentRepositoryFake(),
    provideTaskRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ShipmentRepositoryFake).setShipments(
        seed.shipments ?? shipmentMother.list(5),
      );
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
    }),
  ]);
}
