import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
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
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CategoryRepositoryFake).set(
        seed.categories ?? categoryMother.list(5),
      );
    }),
  ]);
}
