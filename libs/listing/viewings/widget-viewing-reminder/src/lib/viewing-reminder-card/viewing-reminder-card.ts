import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import { Booking, BookingStatus } from '@marketplace/entities/booking/model';
import {
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<BookingStatus, string>>> = {
  requested: 'The seller still has to say yes.',
  confirmed:
    'Bring your ID, and take your time. You don’t have to decide there.',
};

/** A box with its state on top, for a dashboard. */
@Component({
  selector: 'listing-viewing-reminder-card',
  imports: [BookingLabel, BookingTitlePipe, Button, Card, MarketLink, TextPipe],
  template: `<ds-card variant="raised">
    <entity-booking-label [booking]="one()" />
    <h3>{{ one() | bookingTitle }}</h3>
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <a
      dsButton
      variant="secondary"
      size="small"
      [coreMarketLink]="'listing/viewings/viewing/' + one().id"
      >{{ 'Change or cancel' | text }}</a
    >
  </ds-card>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 26rem;
    }
    h3 {
      margin: calc(var(--space) * 2) 0;
      font: 600 1.25rem var(--font-heading);
    }
    p {
      margin: 0 0 calc(var(--space) * 3);
    }
  `,
})
export class ViewingReminderCard {
  readonly one = input.required<Booking>();

  protected readonly next = computed(() => NEXT[this.one().status]);
}
