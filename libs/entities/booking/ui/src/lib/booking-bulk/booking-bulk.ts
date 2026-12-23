import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BOOKING_STATUSES,
  Booking,
  nextBookingStatuses,
} from '@marketplace/entities/booking/model';

import { BookingLabel } from '../booking-label/booking-label';
import { BookingTitlePipe } from '../booking-title-pipe';

/** Tick several bookings to take them out as a table or move them on together. */
@Component({
  selector: 'entity-booking-bulk',
  imports: [BookingLabel, BookingTitlePipe, NumberPipe, TextPipe],
  templateUrl: './booking-bulk.html',
  styleUrl: './booking-bulk.scss',
})
export class BookingBulk {
  readonly bookings = input.required<readonly Booking[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Booking['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.bookings().filter(({ id }) => this.chosen().has(id));
    return BOOKING_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextBookingStatuses(one).includes(value)),
    );
  });

  protected move(status: Booking['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.bookings().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'total',
      'startsAt',
      'endsAt',
      'people',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.bookings()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
