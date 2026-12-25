import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Review, ReviewDraft } from '@marketplace/entities/review/model';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import { BookingLoader } from '@marketplace/entities/booking/data-access';

/** What customers thought of the visit. */
@Service()
export class CustomerRatingsStore extends KindStore<Review, ReviewDraft> {
  protected readonly domain = 'field-service/customer-ratings';
  protected readonly loader = inject(ReviewLoader);
  protected readonly repository = inject(ReviewRepository);
  protected override readonly moves = [
    'published',
    'hidden',
    'rejected',
  ] as const;
  readonly bookings = moreOf(BookingLoader);
  readonly booking = oneOf(BookingLoader);
}
