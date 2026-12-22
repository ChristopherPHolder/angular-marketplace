import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Booking } from '@marketplace/entities/booking/model';
import { BookingHeader } from '@marketplace/entities/booking/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'listing-viewing-page-header',
  imports: [BookingHeader, TextPipe],
  template: `<p class="back">{{ 'Viewing' | text }}</p>
    <div class="top">
      <entity-booking-header [booking]="booking()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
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
  `,
})
export class ViewingPageHeader {
  readonly booking = input.required<Booking>();
}
