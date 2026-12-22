import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BOOKING_STATUSES,
  Booking,
  bookingOption,
  bookingTitle,
} from '@marketplace/entities/booking/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { BookingHighlight } from '../booking-highlight/booking-highlight';

/** Booking for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-booking-card',
  imports: [
    Badge,
    BookingHighlight,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './booking-card.html',
  styleUrl: './booking-card.scss',
})
export class BookingCard {
  readonly booking = input.required<Booking>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bookingTitle(this.booking()));
  protected readonly status = computed(() =>
    bookingOption(BOOKING_STATUSES, this.booking().status),
  );
}
