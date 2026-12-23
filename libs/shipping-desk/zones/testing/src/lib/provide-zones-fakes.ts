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
import { RateCard } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ZonesSeed {
  readonly deliveryAreas?: readonly DeliveryArea[];
  readonly rateCards?: readonly RateCard[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideZonesFakes({ deliveryAreas: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(DeliveryAreaRepositoryFake).refuse(500)`.
 */
export function provideZonesFakes(seed: ZonesSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['shipping-desk.zones.view', 'shipping-desk.zones.manage'],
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
    provideRateCardRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(DeliveryAreaRepositoryFake).setDeliveryAreas(
        seed.deliveryAreas ?? deliveryAreaMother.list(5),
      );
      inject(RateCardRepositoryFake).setRateCards(
        seed.rateCards ?? rateCardMother.list(5),
      );
    }),
  ]);
}
