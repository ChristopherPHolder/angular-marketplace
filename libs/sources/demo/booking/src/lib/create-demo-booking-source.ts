import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { BookingSource } from '@marketplace/entities/booking/contract';
import {
  Booking,
  BookingDraft,
  canBookingBecome,
  bookingTitle,
  selectBookings,
} from '@marketplace/entities/booking/model';

import { BookingRecord, makeBookings } from './make-bookings';

/** Bookings that live in memory. What people change stays until the server stops. */
export function createDemoBookingSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): BookingSource {
  const demo = connection.market(market);

  const settle = (item: BookingRecord): Booking => ({
    ...item,
    listingName: demo.nameOf('listing', item.listingId),
    guestName: demo.nameOf('user', item.guestId),
  });
  const table = demo.table<Booking>('booking', bookingTitle, (start, chance) =>
    makeBookings(start, chance).map(settle),
  );

  return demoSource<Booking, BookingDraft, BookingRecord>({
    label: 'booking',
    table,
    select: selectBookings,
    begin: (draft, id) => ({
      status: 'requested',
      bookedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canBookingBecome,
  });
}
