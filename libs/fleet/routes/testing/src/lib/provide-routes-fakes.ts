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
import { Route } from '@marketplace/entities/route/model';
import {
  RouteRepositoryFake,
  provideRouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { provideShiftRepositoryFake } from '@marketplace/entities/shift/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { provideVehicleRepositoryFake } from '@marketplace/entities/vehicle/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RoutesSeed {
  readonly routes?: readonly Route[];
  readonly shipments?: readonly Shipment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRoutesFakes({ routes: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RouteRepositoryFake).refuse(500)`.
 */
export function provideRoutesFakes(
  seed: RoutesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['fleet.routes.view', 'fleet.routes.manage'],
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
    provideRouteRepositoryFake(),
    provideShipmentRepositoryFake(),
    provideUserRepositoryFake(),
    provideShiftRepositoryFake(),
    provideVehicleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RouteRepositoryFake).setRoutes(seed.routes ?? routeMother.list(5));
      inject(ShipmentRepositoryFake).setShipments(
        seed.shipments ?? shipmentMother.list(5),
      );
    }),
  ]);
}
