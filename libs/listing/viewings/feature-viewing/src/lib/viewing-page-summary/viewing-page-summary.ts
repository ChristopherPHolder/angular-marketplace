import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Booking } from '@marketplace/entities/booking/model';
import { BookingSummary } from '@marketplace/entities/booking/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'listing-viewing-page-summary',
  imports: [BookingSummary, Card, MarketLink, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-booking-summary [booking]="booking()" />
    <ul>
      <li>
        <a [coreMarketLink]="'listing/details/' + booking().listingId">{{
          booking().listingName
        }}</a>
      </li>
    </ul>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 4) 0 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ViewingPageSummary {
  readonly booking = input.required<Booking>();
}
