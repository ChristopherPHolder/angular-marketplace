import {
  BookingCard,
  BookingHighlight,
  BookingInspector,
  BookingLabel,
  BookingRow,
  BookingTile,
  BookingWays,
} from '@marketplace/entities/booking/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws bookings. */
export const bookingViews: RecordViews = {
  input: 'booking',
  inputs: 'bookings',
  ways: BookingWays,
  row: BookingRow,
  card: BookingCard,
  label: BookingLabel,
  inspector: BookingInspector,
  looks: [BookingLabel, BookingHighlight, BookingCard, BookingTile],
};
