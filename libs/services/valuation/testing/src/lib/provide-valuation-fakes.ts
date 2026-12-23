import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';

/** One to sell, `demo:1`, and five boats that cost from 800 to 1,200. */
export const BOATS: readonly Listing[] = [1000, 800, 900, 1000, 1100, 1200].map(
  (amount, index) =>
    listingMother.build({
      id: `demo:${index + 1}`,
      title: index ? `Boat ${index}` : 'My boat',
      status: 'live',
      categoryId: 'demo:3',
      price: { amount, currency: 'EUR' },
    }),
);

/** Somebody signed in, and a few boats to compare with. */
export function provideValuationFakes(
  seed: OverviewSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideOverviewFakes({ listings: BOATS, ...seed }),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake).onPost(
        'markets/wheels/areas/services/offers/valuation',
        quoteMother.build({ id: 'demo:new' }),
      );
    }),
  ]);
}
