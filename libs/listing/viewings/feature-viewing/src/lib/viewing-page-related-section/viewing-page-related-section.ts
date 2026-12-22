import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Booking } from '@marketplace/entities/booking/model';
import { BookingTile } from '@marketplace/entities/booking/ui';

/** A few other bookings. Not there when this is the only one. */
@Component({
  selector: 'listing-viewing-page-related-section',
  imports: [BookingTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More bookings' | text }}</h2>
    <ul>
      @for (booking of items(); track booking.id) {
        <li>
          <entity-booking-tile
            [booking]="booking"
            [link]="'listing/viewings/viewing/' + booking.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ViewingPageRelatedSection {
  readonly items = input.required<readonly Booking[]>();
}
