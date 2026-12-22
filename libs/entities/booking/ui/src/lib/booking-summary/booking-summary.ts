import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  BOOKING_KIND_OPTIONS,
  Booking,
  bookingOption,
} from '@marketplace/entities/booking/model';

import { BookingLabel } from '../booking-label/booking-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-booking-summary',
  imports: [Badge, BookingLabel, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './booking-summary.html',
  styleUrl: './booking-summary.scss',
})
export class BookingSummary {
  readonly booking = input.required<Booking>();

  protected readonly kindOption = computed(() =>
    bookingOption(BOOKING_KIND_OPTIONS, this.booking().kind),
  );
}
