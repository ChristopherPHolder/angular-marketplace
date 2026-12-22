import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Offer } from '@marketplace/entities/offer/model';
import { OfferTitlePipe } from '@marketplace/entities/offer/ui';

/** Tells one of the offers from the others, and what it says. */
@Component({
  selector: 'purchase-my-offers-page-item',
  imports: [Icon, Link, MarketLink, OfferTitlePipe],
  template: `<span class="mark"><ds-icon name="message" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'purchase/offers/offer/' + offer().id"
        >{{ offer() | offerTitle }}</a
      >
      <small>
        <a dsLink [coreMarketLink]="'listing/sellers/' + offer().sellerId">{{
          offer().sellerName
        }}</a>
      </small>
      @if (offer().message; as message) {
        <p>{{ message }}</p>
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
export class MyOffersPageItem {
  readonly offer = input.required<Offer>();
}
