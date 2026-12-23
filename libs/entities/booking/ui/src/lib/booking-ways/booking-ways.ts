import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Booking } from '@marketplace/entities/booking/model';

import { BookingBoard } from '../booking-board/booking-board';
import { BookingMonth } from '../booking-month/booking-month';
import { BookingTimeline } from '../booking-timeline/booking-timeline';
import { BookingPlaces } from '../booking-places/booking-places';
import { BookingComparison } from '../booking-comparison/booking-comparison';
import { BookingBreakdown } from '../booking-breakdown/booking-breakdown';
import { BookingFigures } from '../booking-figures/booking-figures';
import { BookingListSheet } from '../booking-list-sheet/booking-list-sheet';
import { BookingBulk } from '../booking-bulk/booking-bulk';

/** The bookings of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-booking-ways',
  imports: [
    BookingBoard,
    BookingBreakdown,
    BookingBulk,
    BookingComparison,
    BookingFigures,
    BookingListSheet,
    BookingMonth,
    BookingPlaces,
    BookingTimeline,
    TextPipe,
  ],
  templateUrl: './booking-ways.html',
  styleUrl: './booking-ways.scss',
})
export class BookingWays {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Booking['status'];
  }>();

  protected readonly way = signal('list');
}
