import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import {
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
  Booking,
  bookingTitle,
} from '@marketplace/entities/booking/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load bookings, and what is worth knowing about each. */
export const bookingData = recordData<Booking>({
  loader: BookingLoader,
  repository: BookingRepository,
  label: 'Booking',
  failed: 'We couldn’t load the bookings',
  titleOf: bookingTitle,
  sort: 'startsAt',
  statuses: BOOKING_STATUSES,
  choices: { status: BOOKING_STATUSES, kind: BOOKING_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'total', label: 'Total', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
