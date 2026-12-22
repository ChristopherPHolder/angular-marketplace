import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Bid } from '@marketplace/entities/bid/model';
import { BidHeader } from '@marketplace/entities/bid/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'purchase-auction-page-header',
  imports: [BidHeader, Icon, MarketLink, TextPipe],
  template: `<a class="back" coreMarketLink="purchase/auctions/my-bids">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'My bids' | text }}
    </a>
    <div class="top">
      <entity-bid-header [bid]="bid()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-bid-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class AuctionPageHeader {
  readonly bid = input.required<Bid>();
}
