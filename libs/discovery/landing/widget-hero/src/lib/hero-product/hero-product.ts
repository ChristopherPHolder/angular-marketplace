import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingOverlayCard } from '@marketplace/entities/listing/ui';
import { HeroOptions } from '../hero-options';

/** One thing, large, with its price: for a market that has a star. */
@Component({
  selector: 'discovery-hero-product',
  imports: [Button, ListingOverlayCard, MarketLink, TextPipe],
  template: `<div class="stage">
    <div class="words">
      <h2>{{ options().title | text }}</h2>
      <p>{{ options().text | text }}</p>
      <a
        dsButton
        size="large"
        variant="secondary"
        [coreMarketLink]="options().path"
        >{{ options().link | text }}</a
      >
    </div>
    @if (listings()[0]; as listing) {
      <entity-listing-overlay-card
        [listing]="listing"
        [link]="'listing/details/' + listing.id"
      />
    }
  </div>`,
  styles: `
    .stage {
      display: grid;
      gap: calc(var(--space) * 8);
      align-items: center;
    }
    @container (width >= 48rem) {
      .stage {
        grid-template-columns: 1fr 1fr;
      }
    }
    h2 {
      margin: 0;
      font: 700 clamp(1.875rem, 6cqi, 3.5rem) / 1.1 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 44ch;
      margin: calc(var(--space) * 4) 0 calc(var(--space) * 6);
      font-size: 1.125rem;
    }
  `,
})
export class HeroProduct {
  readonly options = input.required<HeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
