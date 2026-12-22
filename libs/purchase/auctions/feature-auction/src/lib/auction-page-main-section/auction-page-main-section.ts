import { Component, input } from '@angular/core';
import { Bid } from '@marketplace/entities/bid/model';
import { BidHighlight } from '@marketplace/entities/bid/ui';
import { AuctionsProgress } from '@marketplace/purchase/auctions/ui';

/** What there is to know about this bid. */
@Component({
  selector: 'purchase-auction-page-main-section',
  imports: [AuctionsProgress, BidHighlight],
  template: `<purchase-auctions-progress [status]="bid().status" />
    <entity-bid-highlight [bid]="bid()" /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class AuctionPageMainSection {
  readonly bid = input.required<Bid>();
}
