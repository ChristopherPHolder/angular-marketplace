import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';

/** Tells one of the listings from the others. */
@Component({
  selector: 'contract-pricing-tracked-competitor-prices-page-item',
  imports: [Image, Link, ListingTitlePipe, MarketLink],
  template: `<ds-image [src]="listing().pictures[0]?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'contract-pricing/competitor-watch/competitor-offer/' + listing().id
        "
        >{{ listing() | listingTitle }}</a
      >
      <small>
        <a dsLink [coreMarketLink]="'listing/sellers/' + listing().sellerId">{{
          listing().sellerName
        }}</a>
        <a
          dsLink
          [coreMarketLink]="
            'discovery/categories/category/' + listing().categoryId
          "
          >{{ listing().categoryName }}</a
        >
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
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
  `,
})
export class TrackedCompetitorPricesPageItem {
  readonly listing = input.required<Listing>();
}
