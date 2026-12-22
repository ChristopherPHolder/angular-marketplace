import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingPicture,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';

/** Half the width for the picture, half for the price. */
@Component({
  selector: 'discovery-deal-of-the-day-hero',
  imports: [
    Badge,
    Button,
    ListingPicture,
    ListingTitlePipe,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  template: `<div class="hero">
    <entity-listing-picture [listing]="listing()" />
    <div class="words">
      <ds-badge tone="danger" variant="solid">{{
        '{percent}% off' | text: { percent: saved() }
      }}</ds-badge>
      <h3>{{ listing() | listingTitle }}</h3>
      <p class="price">
        <strong>{{ listing().price | money }}</strong>
        @if (listing().previousPrice; as before) {
          <s>{{ before | money }}</s>
        }
      </p>
      <a
        dsButton
        size="large"
        [coreMarketLink]="'listing/details/' + listing().id"
        >{{ 'Have a look' | text }}</a
      >
    </div>
  </div>`,
  styles: `
    .hero {
      display: grid;
      gap: calc(var(--space) * 6);
      align-items: center;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    @container (width >= 44rem) {
      .hero {
        grid-template-columns: 1fr 1fr;
      }
    }
    .words {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }
    h3 {
      margin: 0;
      font: 600 clamp(1.5rem, 4cqi, 2.25rem) / 1.2 var(--font-heading);
    }
    .price {
      margin: 0;
    }
    .price strong {
      font-size: 1.5rem;
    }
    s {
      color: var(--color-text-muted);
    }
  `,
})
export class DealOfTheDayHero {
  readonly listing = input.required<Listing>();
  readonly saved = input.required<number>();
}
