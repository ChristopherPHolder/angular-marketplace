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
import { Cover } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
  provideCoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { Plan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ProductsSeed {
  readonly covers?: readonly Cover[];
  readonly plans?: readonly Plan[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideProductsFakes({ covers: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CoverRepositoryFake).refuse(500)`.
 */
export function provideProductsFakes(
  seed: ProductsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['insurance.products.view', 'insurance.products.manage'],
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
    provideCoverRepositoryFake(),
    providePlanRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CoverRepositoryFake).setCovers(seed.covers ?? coverMother.list(5));
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
    }),
  ]);
}
