import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
  Booking,
} from '@marketplace/entities/booking/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BookingTitlePipe } from '../booking-title-pipe';

/** Bookings in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-booking-board',
  imports: [
    BookingTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './booking-board.html',
  styleUrl: './booking-board.scss',
})
export class BookingBoard {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    BOOKING_STATUSES.map((status) => {
      const all = this.bookings().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    }),
  );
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
}
