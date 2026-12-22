import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Booking, bookingTitle } from '@marketplace/entities/booking/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-booking-label',
  imports: [Icon, MarketLink],
  templateUrl: './booking-label.html',
  styleUrl: './booking-label.scss',
})
export class BookingLabel {
  readonly booking = input.required<Booking>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bookingTitle(this.booking()));
}
