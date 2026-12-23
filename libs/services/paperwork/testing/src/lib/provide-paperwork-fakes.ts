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

export const PAPERWORK_API = 'markets/wheels/areas/services';

/** Taking something off the register. The office has one of two papers. */
export const ORDERED_PAPERWORK = quoteMother.build({
  id: 'demo:8',
  kind: 'paperwork',
  status: 'accepted',
  title: 'Take it off the register',
  provider: 'Marrowby Desk',
  customerId: CUSTOMER,
  total: { amount: 39, currency: 'EUR' },
});

/** Somebody signed in, and an office that waits for one more paper. */
export function providePaperworkFakes(
  seed: OverviewSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideOverviewFakes({ offers: [ORDERED_PAPERWORK], ...seed }),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake)
        .onGet(`${PAPERWORK_API}/files/demo:8`, {
          choice: { job: 'take-off' },
          handedIn: [
            {
              paper: 'Your identity card',
              file: 'card.pdf',
              day: '2026-03-06',
            },
          ],
        })
        .onPost(
          `${PAPERWORK_API}/offers/paperwork`,
          quoteMother.build({ id: 'demo:new' }),
        );
    }),
  ]);
}
