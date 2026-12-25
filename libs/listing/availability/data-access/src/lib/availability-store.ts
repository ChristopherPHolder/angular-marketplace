import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** How many are left, and when it is free. */
@Service()
export class AvailabilityStore extends KindStore<Booking, BookingDraft> {
  protected readonly domain = 'listing/availability';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
