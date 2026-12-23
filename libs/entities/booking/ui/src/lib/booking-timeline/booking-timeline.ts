import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BookingTitlePipe } from '../booking-title-pipe';

/** Bookings in the order of starts, month by month. */
@Component({
  selector: 'entity-booking-timeline',
  imports: [
    BookingTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './booking-timeline.html',
  styleUrl: './booking-timeline.scss',
})
export class BookingTimeline {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.bookings()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Booking[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BOOKING_KIND_OPTIONS = BOOKING_KIND_OPTIONS;
}
