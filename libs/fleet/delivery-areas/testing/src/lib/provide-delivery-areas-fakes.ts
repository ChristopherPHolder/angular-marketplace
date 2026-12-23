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
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DeliveryAreasSeed {
  readonly deliveryAreas?: readonly DeliveryArea[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDeliveryAreasFakes({ deliveryAreas: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(DeliveryAreaRepositoryFake).refuse(500)`.
 */
export function provideDeliveryAreasFakes(
  seed: DeliveryAreasSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['fleet.delivery-areas.view', 'fleet.delivery-areas.manage'],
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
    provideDeliveryAreaRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(DeliveryAreaRepositoryFake).setDeliveryAreas(
        seed.deliveryAreas ?? deliveryAreaMother.list(5),
      );
    }),
  ]);
}
