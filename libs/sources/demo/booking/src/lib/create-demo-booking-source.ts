import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Booking,
  BOOKING_KIND,
  BookingDraft,
} from '@marketplace/entities/booking/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { BookingRecord, makeBookings } from './make-bookings';

/** Bookings that live in memory. What people change stays until the server stops. */
export function createDemoBookingSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Booking, BookingDraft> {
  const demo = connection.market(market);

  const settle = (item: BookingRecord): Booking => ({
    ...item,
    listingName: demo.nameOf('listing', item.listingId),
    guestName: demo.nameOf('user', item.guestId),
  });
  const table = demo.tableOf(BOOKING_KIND, makeBookings, settle);

  return demoSource<Booking, BookingDraft, BookingRecord>({
    kind: BOOKING_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'requested',
      bookedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
