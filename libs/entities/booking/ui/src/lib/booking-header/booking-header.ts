import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
  Booking,
  bookingOption,
  bookingTitle,
} from '@marketplace/entities/booking/model';

import { BookingHighlight } from '../booking-highlight/booking-highlight';

/** The top of a page about one booking. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-booking-header',
  imports: [Badge, BookingHighlight, DatePipe, Icon, NumberPipe, TextPipe],
  templateUrl: './booking-header.html',
  styleUrl: './booking-header.scss',
})
export class BookingHeader {
  readonly booking = input.required<Booking>();

  protected readonly title = computed(() => bookingTitle(this.booking()));
  protected readonly status = computed(() =>
    bookingOption(BOOKING_STATUSES, this.booking().status),
  );
  protected readonly kindOption = computed(() =>
    bookingOption(BOOKING_KIND_OPTIONS, this.booking().kind),
  );
}
