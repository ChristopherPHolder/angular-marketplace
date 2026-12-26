import { KindViews } from '@marketplace/core/kinds/util';
import { Booking, BOOKING_KIND } from '@marketplace/entities/booking/model';
import { BookingHighlight } from './booking-highlight/booking-highlight';

/** What only bookings have, for the views and pages that all kinds share. */
export const BOOKING_VIEWS: KindViews<Booking> = {
  kind: BOOKING_KIND,
  highlight: BookingHighlight,
};
