/** One of a few answers. The label is in English, for the `text` pipe. */
export interface BookingOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type BookingStatus =
  | 'requested'
  | 'confirmed'
  | 'completed'
  | 'declined'
  | 'cancelled'
  | 'missed';

/** In the order things usually go. */
export const BOOKING_STATUSES: readonly BookingOption<BookingStatus>[] = [
  { value: 'requested', label: 'Requested', tone: 'warning' },
  { value: 'confirmed', label: 'Confirmed', tone: 'success' },
  { value: 'completed', label: 'Completed', tone: 'neutral' },
  { value: 'declined', label: 'Declined', tone: 'danger' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
  { value: 'missed', label: 'Nobody came', tone: 'danger' },
];

export type BookingKind = 'viewing' | 'reservation' | 'stay' | 'appointment';

export const BOOKING_KIND_OPTIONS: readonly BookingOption<BookingKind>[] = [
  { value: 'viewing', label: 'Viewing', tone: 'primary' },
  { value: 'reservation', label: 'Reservation', tone: 'warning' },
  { value: 'stay', label: 'Stay', tone: 'neutral' },
  { value: 'appointment', label: 'Appointment', tone: 'neutral' },
];

/** How to show an answer: `bookingOption(BOOKING_STATUSES, booking.status)`. */
export function bookingOption<Value extends string>(
  options: readonly BookingOption<Value>[],
  value: Value,
): BookingOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
