import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Bid } from '@marketplace/entities/bid/model';
import { BidSummary } from '@marketplace/entities/bid/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'purchase-auction-page-summary',
  imports: [BidSummary, Card, MarketLink, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-bid-summary [bid]="bid()" />
    <ul>
      <li>
        <a [coreMarketLink]="'listing/details/' + bid().listingId">{{
          bid().listingName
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
export class AuctionPageSummary {
  readonly bid = input.required<Bid>();
}
