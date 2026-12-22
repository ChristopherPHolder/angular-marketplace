import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Bid } from '@marketplace/entities/bid/model';
import { BidTitlePipe } from '@marketplace/entities/bid/ui';

/** Tells one of the bids from the others. */
@Component({
  selector: 'purchase-my-bids-page-item',
  imports: [BidTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="gavel" [size]="20" /></span>
    <div>
      <a class="title" [coreMarketLink]="'purchase/auctions/' + bid().id">{{
        bid() | bidTitle
      }}</a>
      <small>
        <span>{{ bid().bidderName }}</span>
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
  `,
})
export class MyBidsPageItem {
  readonly bid = input.required<Bid>();
}
