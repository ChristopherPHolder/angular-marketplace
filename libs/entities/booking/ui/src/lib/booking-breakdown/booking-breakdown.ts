import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
  Booking,
} from '@marketplace/entities/booking/model';

/** How many bookings there are of each kind and what they add up to. */
@Component({
  selector: 'entity-booking-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './booking-breakdown.html',
  styleUrl: './booking-breakdown.scss',
})
export class BookingBreakdown {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? BOOKING_STATUSES : BOOKING_KIND_OPTIONS;
    const all = this.bookings();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.bookings().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
}
