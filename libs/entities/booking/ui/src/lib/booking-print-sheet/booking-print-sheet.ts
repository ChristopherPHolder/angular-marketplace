import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BOOKING_KIND_OPTIONS,
  Booking,
} from '@marketplace/entities/booking/model';

import { BookingLabel } from '../booking-label/booking-label';
import { BookingTitlePipe } from '../booking-title-pipe';

/** One booking on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-booking-print-sheet',
  imports: [
    BookingLabel,
    BookingTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './booking-print-sheet.html',
  styleUrl: './booking-print-sheet.scss',
})
export class BookingPrintSheet {
  readonly booking = input.required<Booking>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BOOKING_KIND_OPTIONS = BOOKING_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
