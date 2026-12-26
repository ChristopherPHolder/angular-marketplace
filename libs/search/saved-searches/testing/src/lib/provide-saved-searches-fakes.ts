import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { SavedSearch } from '@marketplace/entities/saved-search/model';
import {
  SavedSearchRepositoryFake,
  provideSavedSearchRepositoryFake,
  savedSearchMother,
} from '@marketplace/entities/saved-search/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SavedSearchesSeed {
  readonly searches?: readonly SavedSearch[];
  /** What every search finds. */
  readonly listings?: readonly Listing[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSavedSearchesFakes({ searches: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SavedSearchRepositoryFake).refuse(500)`.
 */
export function provideSavedSearchesFakes(
  seed: SavedSearchesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideActionsFake(),
    provideApiClientFake(),
    provideSavedSearchRepositoryFake(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      const items = seed.listings ?? listingMother.list(5);
      inject(SavedSearchRepositoryFake).set(
        seed.searches ?? savedSearchMother.list(3),
      );
      inject(ApiClientFake).onGet('markets/wheels/search', {
        items,
        total: items.length,
        pageSize: 24,
        facets: [],
      });
    }),
  ]);
}
