import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BID_STATUSES,
  Bid,
  nextBidStatuses,
} from '@marketplace/entities/bid/model';

/** Every status one bid can have, where it is now and what may come next. */
@Component({
  selector: 'entity-bid-flow',
  imports: [TextPipe],
  templateUrl: './bid-flow.html',
  styleUrl: './bid-flow.scss',
})
export class BidFlow {
  readonly bid = input.required<Bid>();

  protected readonly looking = linkedSignal(() => this.bid().status);
  protected readonly steps = computed(() => {
    const next = nextBidStatuses(this.bid());
    return BID_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.bid().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextBidStatuses({ ...this.bid(), status: this.looking() });
    return BID_STATUSES.filter(({ value }) => next.includes(value));
  });
}
