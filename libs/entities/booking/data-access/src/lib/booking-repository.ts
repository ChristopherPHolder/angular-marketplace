import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Booking,
  BookingDraft,
  BOOKING_KIND,
} from '@marketplace/entities/booking/model';

/** The bookings of the current market, from our own backend. */
@Service()
export class BookingRepository extends KindRepository<Booking, BookingDraft> {
  readonly kind = BOOKING_KIND;
}
