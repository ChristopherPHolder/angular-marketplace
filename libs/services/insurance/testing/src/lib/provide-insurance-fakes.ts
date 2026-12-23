import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  CUSTOMER,
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';

export const INSURANCE_API = 'markets/wheels/areas/services';

/** An insurance that runs: comfort cover for something worth 1,000. */
export const RUNNING_POLICY = quoteMother.build({
  id: 'demo:4',
  kind: 'insurance',
  status: 'accepted',
  title: 'Comfort cover',
  provider: 'Calm Cover',
  customerId: CUSTOMER,
  total: { amount: 81, currency: 'EUR' },
  monthly: { amount: 6.75, currency: 'EUR' },
  createdAt: '2026-01-10T09:00:00Z',
});

/** Somebody signed in, and an insurance company that knows one policy. */
export function provideInsuranceFakes(
  seed: OverviewSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideOverviewFakes({ offers: [RUNNING_POLICY], ...seed }),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake)
        .onGet(`${INSURANCE_API}/files/demo:4`, {
          choice: {
            cover: 'Comfort',
            kind: 'device',
            worth: 1000,
            claims: 0,
            excess: 150,
          },
          damages: [],
        })
        .onPost(
          `${INSURANCE_API}/offers/insurance`,
          quoteMother.build({ id: 'demo:new' }),
        );
    }),
  ]);
}
