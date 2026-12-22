import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CategoriesSeed {
  readonly categories?: readonly Category[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCategoriesFakes({ categories: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CategoryRepositoryFake).refuse(500)`.
 */
export function provideCategoriesFakes(
  seed: CategoriesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideEnvironmentInitializer(() => {
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? categoryMother.list(5),
      );
    }),
  ]);
}
