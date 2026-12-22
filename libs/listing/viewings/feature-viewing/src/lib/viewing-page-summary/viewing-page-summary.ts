import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { Booking } from '@marketplace/entities/booking/model';
import { BookingSummary } from '@marketplace/entities/booking/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'listing-viewing-page-summary',
  imports: [BookingSummary, Card, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-booking-summary [booking]="booking()" />
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class ViewingPageSummary {
  readonly booking = input.required<Booking>();
}
