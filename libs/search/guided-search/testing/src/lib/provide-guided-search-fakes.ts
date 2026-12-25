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
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface GuidedSearchSeed {
  readonly listings?: readonly Listing[];
  readonly categories?: readonly Category[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideGuidedSearchFakes({ listings: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ListingRepositoryFake).refuse(500)`.
 */
export function provideGuidedSearchFakes(
  seed: GuidedSearchSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideListingRepositoryFake(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ListingRepositoryFake).set(seed.listings ?? listingMother.list(5));
      inject(CategoryRepositoryFake).set(
        seed.categories ?? categoryMother.list(5),
      );
    }),
  ]);
}
