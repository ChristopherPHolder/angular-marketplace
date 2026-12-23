import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { answerPlaces, createFoundPlace } from '@marketplace/core/maps/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  CUSTOMER,
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';

export const TRANSPORT_API = 'markets/wheels/areas/services';

/** Something goes from Tarnwick to Mill Lane on the next tour. Booked on March 9. */
export const BOOKED_TRANSPORT = quoteMother.build({
  id: 'demo:6',
  kind: 'transport',
  status: 'accepted',
  title: 'On the next tour',
  provider: 'Heavy Haul',
  customerId: CUSTOMER,
  total: { amount: 220, currency: 'EUR' },
  createdAt: '2026-03-09T09:00:00Z',
});

/** Two towns a degree apart, which is about 111 kilometers. */
export function provideTransportFakes(
  seed: OverviewSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideOverviewFakes({ offers: [BOOKED_TRANSPORT], ...seed }),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake)
        .onGet(
          'maps/places',
          answerPlaces([
            createFoundPlace('Tarnwick', { latitude: 40, longitude: -30 }),
            createFoundPlace('Mill Lane 4', { latitude: 41, longitude: -30 }),
          ]),
        )
        .onGet('maps/shapes', [])
        .onGet(`${TRANSPORT_API}/files/demo:6`, {
          choice: {
            from: 'Tarnwick@40,-30',
            to: 'Mill Lane 4@41,-30',
            kilograms: 400,
            canRoll: false,
            hasStairs: false,
            service: 'tour',
            day: '',
          },
        })
        .onPost(
          `${TRANSPORT_API}/offers/transport`,
          quoteMother.build({ id: 'demo:new' }),
        );
    }),
  ]);
}
