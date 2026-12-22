import type { Booking } from './booking';
import { BOOKING_KIND_OPTIONS, BOOKING_STATUSES } from './booking-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Booking>(
  {
    id: text,
    status: oneOf(BOOKING_STATUSES),
    listingId: text,
    listingName: text,
    guestId: text,
    guestName: text,
    kind: oneOf(BOOKING_KIND_OPTIONS),
    startsAt: moment,
    endsAt: moment,
    people: number,
    place: text,
    bookedAt: moment,
  },
  {
    total: money,
    deposit: money,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readBooking(value: unknown): Booking | undefined {
  return read(value);
}
