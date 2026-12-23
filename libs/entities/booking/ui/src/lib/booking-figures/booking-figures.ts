import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Booking } from '@marketplace/entities/booking/model';

/** The numbers of all bookings together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-booking-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './booking-figures.html',
  styleUrl: './booking-figures.scss',
})
export class BookingFigures {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly people = computed(() =>
    this.figure(
      this.bookings().map((one) => one.people),
      undefined,
    ),
  );
  protected readonly total = computed(() =>
    this.figure(
      this.bookings().map((one) => one.total?.amount),
      this.bookings().find((one) => one.total)?.total?.currency,
    ),
  );
  protected readonly deposit = computed(() =>
    this.figure(
      this.bookings().map((one) => one.deposit?.amount),
      this.bookings().find((one) => one.deposit)?.deposit?.currency,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}
