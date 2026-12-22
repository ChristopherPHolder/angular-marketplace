import { Component, input } from '@angular/core';
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingHighlight,
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'listing-viewing-page-heading',
  imports: [BookingHighlight, BookingLabel, BookingTitlePipe],
  template: `<div class="names">
      <h1>{{ booking() | bookingTitle }}</h1>
      <entity-booking-label [booking]="booking()" />
    </div>
    <entity-booking-highlight [booking]="booking()" />
    <div class="actions"><ng-content /></div>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    .names,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 6cqi, 2.25rem) / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .actions {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class ViewingPageHeading {
  readonly booking = input.required<Booking>();
}
