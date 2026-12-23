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
import { Goal } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
  provideGoalRepositoryFake,
} from '@marketplace/entities/goal/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AssortmentGapsSeed {
  readonly categories?: readonly Category[];
  readonly goals?: readonly Goal[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAssortmentGapsFakes({ categories: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CategoryRepositoryFake).refuse(500)`.
 */
export function provideAssortmentGapsFakes(
  seed: AssortmentGapsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'seller-relations.assortment-gaps.view',
        'seller-relations.assortment-gaps.manage',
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
    provideGoalRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? categoryMother.list(5),
      );
      inject(GoalRepositoryFake).setGoals(seed.goals ?? goalMother.list(5));
    }),
  ]);
}
