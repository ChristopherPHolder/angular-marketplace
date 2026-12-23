import { Component, input, signal } from '@angular/core';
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

/** Everything about one booking beside a list, in groups that fold. */
@Component({
  selector: 'entity-booking-detail-panel',
  imports: [BookingTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './booking-detail-panel.html',
  styleUrl: './booking-detail-panel.scss',
})
export class BookingDetailPanel {
  readonly booking = input.required<Booking>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BOOKING_KIND_OPTIONS = BOOKING_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.booking().id);
    this.copied.set(true);
  }
}
