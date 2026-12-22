import type { Money } from '@marketplace/toolkit/money';
import type { BookingKind, BookingStatus } from './booking-options';

/** One booking, whichever source it comes from. */
export interface Booking {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: BookingStatus;
  readonly listingId: string;
  readonly listingName: string;
  readonly guestId: string;
  readonly guestName: string;
  readonly kind: BookingKind;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly people: number;
  readonly total?: Money;
  readonly deposit?: Money;
  readonly place: string;
  readonly note?: string;
  readonly bookedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type BookingDraft = Omit<
  Booking,
  'id' | 'listingName' | 'guestName' | 'bookedAt' | 'status'
> & {
  /** Without it, a new one starts as `requested`. */
  readonly status?: BookingStatus;
};
