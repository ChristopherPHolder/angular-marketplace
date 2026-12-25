import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Promotion } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DealsSeed {
  readonly listings?: readonly Listing[];
  readonly promotions?: readonly Promotion[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDealsFakes({ listings: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ListingRepositoryFake).refuse(500)`.
 */
export function provideDealsFakes(seed: DealsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideListingRepositoryFake(),
    providePromotionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ListingRepositoryFake).set(seed.listings ?? listingMother.list(5));
      inject(PromotionRepositoryFake).set(
        seed.promotions ?? promotionMother.list(5),
      );
    }),
  ]);
}
