import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Booking } from '@marketplace/entities/booking/model';

/** Something somebody has for a while: until when, and what they left for it. */
@Component({
  selector: 'services-rental-line',
  imports: [DatePipe, Link, MarketLink, MoneyPipe, TextPipe],
  template: `
    @let one = rental();
    <a dsLink [coreMarketLink]="'services/rentals/' + one.id">{{
      one.listingName
    }}</a>
    <span
      >{{ one.startsAt | date }} – {{ one.endsAt | date }},
      {{ one.place }}</span
    >
    @if (one.deposit; as deposit) {
      <span class="deposit">{{ 'Deposit' | text }} {{ deposit | money }}</span>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: calc(var(--space) * 1) calc(var(--space) * 4);
      padding-block: calc(var(--space) * 3);
    }

    span {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }

    .deposit {
      grid-row: 1 / 3;
      grid-column: 2;
      align-self: center;
    }
  `,
})
export class RentalLine {
  readonly rental = input.required<Booking>();
}
