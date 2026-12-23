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
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { Review } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  provideReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CustomerRatingsSeed {
  readonly reviews?: readonly Review[];
  readonly bookings?: readonly Booking[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCustomerRatingsFakes({ reviews: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReviewRepositoryFake).refuse(500)`.
 */
export function provideCustomerRatingsFakes(
  seed: CustomerRatingsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideBookingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReviewRepositoryFake).setReviews(
        seed.reviews ?? reviewMother.list(5),
      );
      inject(BookingRepositoryFake).setBookings(
        seed.bookings ?? bookingMother.list(5),
      );
    }),
  ]);
}
