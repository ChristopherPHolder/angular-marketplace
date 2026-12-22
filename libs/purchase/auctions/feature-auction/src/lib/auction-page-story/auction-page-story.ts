import { Component, input } from '@angular/core';
import { Bid } from '@marketplace/entities/bid/model';
import { AuctionsProgress } from '@marketplace/purchase/auctions/ui';

/** What there is to know about this bid. */
@Component({
  selector: 'purchase-auction-page-story',
  imports: [AuctionsProgress],
  template: `<purchase-auctions-progress [status]="bid().status" /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class AuctionPageStory {
  readonly bid = input.required<Bid>();
}
