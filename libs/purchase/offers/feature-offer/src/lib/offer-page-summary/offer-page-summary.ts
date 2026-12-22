import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Offer } from '@marketplace/entities/offer/model';
import { OfferSummary } from '@marketplace/entities/offer/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'purchase-offer-page-summary',
  imports: [Card, MarketLink, OfferSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-offer-summary [offer]="offer()" />
    <ul>
      <li>
        <a [coreMarketLink]="'listing/details/' + offer().listingId">{{
          offer().listingName
        }}</a>
      </li>
      <li>
        <a [coreMarketLink]="'listing/sellers/' + offer().sellerId">{{
          offer().sellerName
        }}</a>
      </li>
    </ul>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 4) 0 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class OfferPageSummary {
  readonly offer = input.required<Offer>();
}
