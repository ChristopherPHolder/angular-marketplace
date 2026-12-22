import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';

/** A strip across the page, for as long as it is on its way. */
@Component({
  selector: 'listing-viewing-reminder-one-line',
  imports: [BookingLabel, BookingTitlePipe, Link, MarketLink, TextPipe],
  template: `<div class="strip">
    <entity-booking-label [booking]="one()" />
    <span>{{ one() | bookingTitle }}</span>
    <a dsLink [coreMarketLink]="'listing/viewings/viewing/' + one().id">{{
      'Change or cancel' | text
    }}</a>
  </div>`,
  styles: `
    .strip {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: calc(var(--space) * 3);
      padding: calc(var(--space) * 2) calc(var(--space) * 4);
      background: color-mix(
        in srgb,
        var(--color-primary) 10%,
        var(--color-surface)
      );
    }
  `,
})
export class ViewingReminderOneLine {
  readonly one = input.required<Booking>();
}
