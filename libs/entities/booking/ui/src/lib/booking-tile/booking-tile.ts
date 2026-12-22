import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Booking, bookingTitle } from '@marketplace/entities/booking/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-booking-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './booking-tile.html',
  styleUrl: './booking-tile.scss',
})
export class BookingTile {
  readonly booking = input.required<Booking>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bookingTitle(this.booking()));
}
