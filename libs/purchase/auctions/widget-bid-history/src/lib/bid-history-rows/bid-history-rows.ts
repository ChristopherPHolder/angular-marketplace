import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Bid } from '@marketplace/entities/bid/model';
import { BidRow } from '@marketplace/entities/bid/ui';
import { BidHistoryOptions } from '../bid-history-options';

/** One below the other, with a picture. */
@Component({
  selector: 'purchase-bid-history-rows',
  imports: [BidRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of bids(); track item.id) {
      <li>
        <entity-bid-row [bid]="item" [link]="'purchase/auctions/' + item.id" />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
    }
    li {
      padding-block: calc(var(--space) * 4);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class BidHistoryRows {
  readonly options = input.required<BidHistoryOptions>();
  readonly bids = input.required<readonly Bid[]>();
}
