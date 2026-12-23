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
export interface CategoryCurationSeed {
  readonly categories?: readonly Category[];
  readonly listings?: readonly Listing[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCategoryCurationFakes({ categories: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CategoryRepositoryFake).refuse(500)`.
 */
export function provideCategoryCurationFakes(
  seed: CategoryCurationSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'merchandising.category-curation.view',
        'merchandising.category-curation.manage',
      ],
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
    provideCategoryRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? categoryMother.list(5),
      );
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
    }),
  ]);
}
