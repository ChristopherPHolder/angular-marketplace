import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Booking } from '@marketplace/entities/booking/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { BookingHighlight } from '../booking-highlight/booking-highlight';
import { BookingLabel } from '../booking-label/booking-label';
import { BookingTitlePipe } from '../booking-title-pipe';

/** Booking for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-booking-card',
  imports: [
    BookingHighlight,
    BookingLabel,
    BookingTitlePipe,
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
}
