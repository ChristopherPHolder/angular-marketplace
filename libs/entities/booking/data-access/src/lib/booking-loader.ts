import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Booking } from '@marketplace/entities/booking/model';
import { BookingRepository } from './booking-repository';

/** Loads bookings for a page, and follows what is asked for. */
@Service()
export class BookingLoader extends KindLoader<Booking> {
  protected readonly repository = inject(BookingRepository);
}
