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
import { RateCard } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SchedulesSeed {
  readonly rateCards?: readonly RateCard[];
  readonly categories?: readonly Category[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSchedulesFakes({ rateCards: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RateCardRepositoryFake).refuse(500)`.
 */
export function provideSchedulesFakes(
  seed: SchedulesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'commissions.schedules.view',
        'commissions.schedules.manage',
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
    provideRateCardRepositoryFake(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RateCardRepositoryFake).setRateCards(
        seed.rateCards ?? rateCardMother.list(5),
      );
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? categoryMother.list(5),
      );
    }),
  ]);
}
