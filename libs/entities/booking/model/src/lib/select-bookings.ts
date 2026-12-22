import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Booking } from './booking';

/** From the start, unless asked otherwise. */
export const STANDARD_BOOKING_SORT = 'startsAt';

/** The words one is found by. */
export function bookingWords(booking: Booking): string {
  return [booking.listingName, booking.guestName, booking.note, booking.place]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectBookings(
  bookings: readonly Booking[],
  {
    text = '',
    sort = STANDARD_BOOKING_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Booking> {
  const { items, total } = searchWithin(
    bookings,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: bookingWords, values: (booking) => ({ ...booking }), pageSize },
  );
  return { items, total, page, pageSize };
}
