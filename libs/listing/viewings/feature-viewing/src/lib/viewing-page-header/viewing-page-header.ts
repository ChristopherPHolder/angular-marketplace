import { Component, input } from '@angular/core';
import { Booking } from '@marketplace/entities/booking/model';
import { BookingHeader } from '@marketplace/entities/booking/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'listing-viewing-page-header',
  imports: [BookingHeader],
  template: `<div class="top">
    <entity-booking-header [booking]="booking()" />
    <div class="actions"><ng-content /></div>
  </div>`,
  styles: `
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-booking-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class ViewingPageHeader {
  readonly booking = input.required<Booking>();
}
