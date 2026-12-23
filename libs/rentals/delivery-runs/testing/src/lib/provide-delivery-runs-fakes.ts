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
import { Rental } from '@marketplace/entities/rental/model';
import {
  RentalRepositoryFake,
  provideRentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import { Route } from '@marketplace/entities/route/model';
import {
  RouteRepositoryFake,
  provideRouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DeliveryRunsSeed {
  readonly routes?: readonly Route[];
  readonly rentals?: readonly Rental[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDeliveryRunsFakes({ routes: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RouteRepositoryFake).refuse(500)`.
 */
export function provideDeliveryRunsFakes(
  seed: DeliveryRunsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideRentalRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RouteRepositoryFake).setRoutes(seed.routes ?? routeMother.list(5));
      inject(RentalRepositoryFake).setRentals(
        seed.rentals ?? rentalMother.list(5),
      );
    }),
  ]);
}
