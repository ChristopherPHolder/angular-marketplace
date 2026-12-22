import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import { BID_STATUSES, BidStatus } from '@marketplace/entities/bid/model';

const WAY: readonly BidStatus[] = ['leading', 'outbid', 'lost'];

/** How far one is on its usual way from “Highest bid” to “Lost”. */
@Component({
  selector: 'purchase-auctions-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="status()"
    [statuses]="statuses"
    [way]="way"
  />`,
})
export class AuctionsProgress {
  readonly status = input.required<BidStatus>();

  protected readonly statuses = BID_STATUSES;
  protected readonly way = WAY;
}
