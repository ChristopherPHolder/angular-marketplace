import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';

/** One line across the page, to be seen without taking room. */
@Component({
  selector: 'discovery-deal-of-the-day-strip',
  imports: [Badge, Link, ListingTitlePipe, MarketLink, MoneyPipe, TextPipe],
  template: `<div class="strip">
    <ds-badge tone="danger" variant="solid">{{
      '{percent}% off' | text: { percent: saved() }
    }}</ds-badge>
    <strong>{{ listing() | listingTitle }}</strong>
    <p class="price">
      <strong>{{ listing().price | money }}</strong>
      @if (listing().previousPrice; as before) {
        <s>{{ before | money }}</s>
      }
    </p>
    <a dsLink [coreMarketLink]="'listing/details/' + listing().id">{{
      'Have a look' | text
    }}</a>
  </div>`,
  styles: `
    .strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2) calc(var(--space) * 4);
      padding: calc(var(--space) * 3) calc(var(--space) * 4);
      border-inline-start: 4px solid var(--color-danger);
      background: var(--color-surface);
    }
    .price {
      margin: 0;
    }
    s {
      color: var(--color-text-muted);
    }
  `,
})
export class DealOfTheDayStrip {
  readonly listing = input.required<Listing>();
  readonly saved = input.required<number>();
}
