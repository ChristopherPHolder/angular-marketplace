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
import { Review } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReviewsSeed {
  readonly reviews?: readonly Review[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReviewsFakes({ reviews: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReviewRepositoryFake).refuse(500)`.
 */
export function provideReviewsFakes(
  seed: ReviewsSeed = {},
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
    provideReviewRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReviewRepositoryFake).setReviews(
        seed.reviews ?? reviewMother.list(5),
      );
    }),
  ]);
}
