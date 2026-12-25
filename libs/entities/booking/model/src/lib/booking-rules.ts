import type { Booking } from './booking';
import { BOOKING_KIND } from './booking-kind';

export function bookingNights({
  startsAt,
  endsAt,
}: Pick<Booking, 'startsAt' | 'endsAt'>): number {
  const day = (moment: string) => Date.parse(moment.slice(0, 10));
  return Math.max(0, Math.round((day(endsAt) - day(startsAt)) / 86_400_000));
}

/** Whether two people would stand at the same door. One may leave when the next arrives. */
export function bookingsClash(one: Booking, other: Booking): boolean {
  return (
    one.id !== other.id &&
    one.listingId === other.listingId &&
    BOOKING_KIND.isOpen(one) &&
    BOOKING_KIND.isOpen(other) &&
    one.startsAt < other.endsAt &&
    other.startsAt < one.endsAt
  );
}
