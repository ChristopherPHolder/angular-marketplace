import type { Booking } from './booking';
import type { BookingStatus } from './booking-options';

/** What to call one, in a list or a page title. */
export function bookingTitle(booking: Booking): string {
  return booking.listingName;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<BookingStatus, readonly BookingStatus[]>> = {
  requested: ['confirmed', 'declined', 'cancelled'],
  confirmed: ['completed', 'cancelled', 'missed'],
  completed: [],
  declined: [],
  cancelled: [],
  missed: [],
};

const OPEN: readonly BookingStatus[] = ['requested', 'confirmed'];

export function nextBookingStatuses({
  status,
}: Pick<Booking, 'status'>): readonly BookingStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canBookingBecome(
  { status }: Pick<Booking, 'status'>,
  next: BookingStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isBookingOpen({ status }: Pick<Booking, 'status'>): boolean {
  return OPEN.includes(status);
}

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
    isBookingOpen(one) &&
    isBookingOpen(other) &&
    one.startsAt < other.endsAt &&
    other.startsAt < one.endsAt
  );
}
