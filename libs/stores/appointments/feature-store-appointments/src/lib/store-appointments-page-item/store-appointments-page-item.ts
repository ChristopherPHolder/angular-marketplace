import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Booking } from '@marketplace/entities/booking/model';
import { BookingTitlePipe } from '@marketplace/entities/booking/ui';

/** Tells one of the bookings from the others, and what it says. */
@Component({
  selector: 'stores-store-appointments-page-item',
  imports: [BookingTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="calendar" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'stores/appointments/store-appointment/' + booking().id
        "
        >{{ booking() | bookingTitle }}</a
      >
      <small>
        <span>{{ booking().guestName }}</span>
      </small>
      @if (booking().note; as note) {
        <p>{{ note }}</p>
      }
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class StoreAppointmentsPageItem {
  readonly booking = input.required<Booking>();
}
