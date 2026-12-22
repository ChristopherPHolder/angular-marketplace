import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';

/** What it is and where it stands. */
@Component({
  selector: 'listing-viewing-reminder-compact',
  imports: [BookingLabel, BookingTitlePipe, Link, MarketLink, TextPipe],
  template: `<div class="line">
      <strong>{{ one() | bookingTitle }}</strong>
      <entity-booking-label [booking]="one()" />
    </div>
    <a
      dsLink
      look="quiet"
      [coreMarketLink]="'listing/viewings/viewing/' + one().id"
      >{{ 'Change or cancel' | text }}</a
    >`,
  styles: `
    .line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class ViewingReminderCompact {
  readonly one = input.required<Booking>();
}
