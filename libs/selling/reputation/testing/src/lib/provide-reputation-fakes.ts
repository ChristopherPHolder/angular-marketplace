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
import { Review } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReputationSeed {
  readonly reviews?: readonly Review[];
  readonly sellers?: readonly Seller[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReputationFakes({ reviews: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReviewRepositoryFake).refuse(500)`.
 */
export function provideReputationFakes(
  seed: ReputationSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['selling.reputation.view', 'selling.reputation.manage'],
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
    provideReviewRepositoryFake(),
    provideSellerRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReviewRepositoryFake).setReviews(
        seed.reviews ?? reviewMother.list(5, { status: 'published' }),
      );
      inject(SellerRepositoryFake).setSellers(
        seed.sellers ?? sellerMother.list(5),
      );
    }),
  ]);
}
