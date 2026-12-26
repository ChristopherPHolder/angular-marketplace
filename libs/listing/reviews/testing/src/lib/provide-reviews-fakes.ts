import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideUploadsFake } from '@marketplace/core/media/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { Review } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { summaryOf } from '@marketplace/listing/reviews/util';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReviewsSeed {
  readonly reviews?: readonly Review[];
  readonly listings?: readonly Listing[];
  /** What Ada bought. Nothing, unless a test says so. */
  readonly orders?: readonly Order[];
  /** What Ada may do besides buying. */
  readonly permissions?: readonly string[];
}

/**
 * A market with a backend that lives in memory, visited by Ada, `demo:1`:
 * `providers: [provideReviewsFakes({ reviews: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReviewRepositoryFake).refuse(500)`.
 */
export function provideReviewsFakes({
  reviews = reviewMother.list(5),
  listings = listingMother.list(5),
  orders = [],
  permissions = [],
}: ReviewsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideActionsFake(),
    // It brings the fake of the API with it.
    provideUploadsFake(),
    provideReviewRepositoryFake(),
    provideListingRepositoryFake(),
    provideOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReviewRepositoryFake).set(reviews);
      inject(ListingRepositoryFake).set(listings);
      inject(OrderRepositoryFake).set(orders);
      const area = 'markets/wheels/areas/listing/reviews';
      inject(ApiClientFake)
        .onGet(`${area}/helped`, { ids: [] })
        .onGet(`${area}/summary`, ({ params: { listingId } }) =>
          summaryOf(
            reviews.filter(
              (one) =>
                one.status === 'published' &&
                (!listingId || one.listingId === listingId),
            ),
          ),
        );
    }),
  ]);
}
