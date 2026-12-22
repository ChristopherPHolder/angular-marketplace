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
  Booking,
  bookingOption,
} from '@marketplace/entities/booking/model';

import { BookingHighlight } from '../booking-highlight/booking-highlight';
import { BookingLabel } from '../booking-label/booking-label';
import { BookingTitlePipe } from '../booking-title-pipe';

/** The top of a page about one booking. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-booking-header',
  imports: [
    Badge,
    BookingHighlight,
    BookingLabel,
    BookingTitlePipe,
    DatePipe,
    Icon,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './booking-header.html',
  styleUrl: './booking-header.scss',
})
export class BookingHeader {
  readonly booking = input.required<Booking>();

  protected readonly kindOption = computed(() =>
    bookingOption(BOOKING_KIND_OPTIONS, this.booking().kind),
  );
}
