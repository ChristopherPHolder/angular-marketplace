import { Component, computed, input } from '@angular/core';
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

import { BookingTitlePipe } from '../booking-title-pipe';

/** All bookings as one table for paper, with sums below. */
@Component({
  selector: 'entity-booking-list-sheet',
  imports: [BookingTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './booking-list-sheet.html',
  styleUrl: './booking-list-sheet.scss',
})
export class BookingListSheet {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.bookings();
    return {
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      people: all.reduce((total, one) => total + (one.people ?? 0), 0),
      deposit: all.reduce(
        (total, one) => total + (one.deposit?.amount ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.bookings().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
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
