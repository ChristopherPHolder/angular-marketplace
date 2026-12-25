import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Booking a time or a place. */
@Service()
export class BookingsStore extends KindStore<Booking, BookingDraft> {
  protected readonly domain = 'product/bookings';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  protected override readonly moves = [
    'confirmed',
    'declined',
    'cancelled',
  ] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
