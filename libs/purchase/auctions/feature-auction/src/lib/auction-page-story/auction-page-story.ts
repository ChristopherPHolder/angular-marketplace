import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import { BID_STATUSES, Bid, BidStatus } from '@marketplace/entities/bid/model';

const WAY: readonly BidStatus[] = ['leading', 'outbid', 'lost'];

/** What there is to know about this bid. */
@Component({
  selector: 'purchase-auction-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="bid().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class AuctionPageStory {
  readonly bid = input.required<Bid>();

  protected readonly statuses = BID_STATUSES;
  protected readonly way = WAY;
}
