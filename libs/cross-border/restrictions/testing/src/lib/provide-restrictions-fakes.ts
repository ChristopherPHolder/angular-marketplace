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
import { Policy } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RestrictionsSeed {
  readonly policies?: readonly Policy[];
  readonly categories?: readonly Category[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRestrictionsFakes({ policies: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PolicyRepositoryFake).refuse(500)`.
 */
export function provideRestrictionsFakes(
  seed: RestrictionsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'cross-border.restrictions.view',
        'cross-border.restrictions.manage',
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
    providePolicyRepositoryFake(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PolicyRepositoryFake).setPolicies(
        seed.policies ?? policyMother.list(5),
      );
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? categoryMother.list(5),
      );
    }),
  ]);
}
