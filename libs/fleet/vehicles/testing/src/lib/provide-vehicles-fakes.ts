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
import { Vehicle } from '@marketplace/entities/vehicle/model';
import {
  VehicleRepositoryFake,
  provideVehicleRepositoryFake,
  vehicleMother,
} from '@marketplace/entities/vehicle/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface VehiclesSeed {
  readonly vehicles?: readonly Vehicle[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideVehiclesFakes({ vehicles: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(VehicleRepositoryFake).refuse(500)`.
 */
export function provideVehiclesFakes(
  seed: VehiclesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['fleet.vehicles.view', 'fleet.vehicles.manage'],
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
    provideVehicleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(VehicleRepositoryFake).setVehicles(
        seed.vehicles ?? vehicleMother.list(5),
      );
    }),
  ]);
}
