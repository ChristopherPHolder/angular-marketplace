import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import {
  Booking,
  BookingDraft,
  BOOKING_KIND,
} from '@marketplace/entities/booking/model';
import { bookingMother } from './booking.mother';

/** Keeps bookings in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class BookingRepositoryFake extends KindRepositoryFake<
  Booking,
  BookingDraft
> {
  readonly kind = BOOKING_KIND;
  protected readonly mother = bookingMother;
}

export function provideBookingRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BookingRepositoryFake,
    { provide: BookingRepository, useExisting: BookingRepositoryFake },
  ]);
}
