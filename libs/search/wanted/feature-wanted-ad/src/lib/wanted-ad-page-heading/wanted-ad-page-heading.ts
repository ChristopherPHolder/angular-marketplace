import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';
import {
  ListingLabel,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { PriceLabel } from '@marketplace/entities/price/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'search-wanted-ad-page-heading',
  imports: [
    Icon,
    ListingLabel,
    ListingTitlePipe,
    MarketLink,
    PriceLabel,
    TextPipe,
  ],
  template: `<a class="back" coreMarketLink="search/wanted">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Wanted ads' | text }}
    </a>
    <div class="names">
      <h1>{{ listing() | listingTitle }}</h1>
      @if (listing().status !== 'live') {
        <entity-listing-label [listing]="listing()" />
      }
    </div>
    <entity-price-label class="amount" [price]="price()" />
    <div class="actions"><ng-content /></div>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 24px;
      color: var(--color-text-muted);
      font-size: 0.875rem;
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
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
    .actions {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class WantedAdPageHeading {
  readonly listing = input.required<Listing>();

  protected readonly price = computed(() => listingPrice(this.listing()));
}
