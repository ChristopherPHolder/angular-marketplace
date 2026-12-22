import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
  Booking,
  bookingOption,
  bookingTitle,
} from '@marketplace/entities/booking/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-booking-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './booking-row.html',
  styleUrl: './booking-row.scss',
})
export class BookingRow {
  readonly booking = input.required<Booking>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bookingTitle(this.booking()));
  protected readonly status = computed(() =>
    bookingOption(BOOKING_STATUSES, this.booking().status),
  );
  protected readonly kindOption = computed(() =>
    bookingOption(BOOKING_KIND_OPTIONS, this.booking().kind),
  );
}
