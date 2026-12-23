import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BIDDER_STATUSES,
  Bidder,
  nextBidderStatuses,
} from '@marketplace/entities/bidder/model';

/** Every status one bidder can have, where it is now and what may come next. */
@Component({
  selector: 'entity-bidder-flow',
  imports: [TextPipe],
  templateUrl: './bidder-flow.html',
  styleUrl: './bidder-flow.scss',
})
export class BidderFlow {
  readonly bidder = input.required<Bidder>();

  protected readonly looking = linkedSignal(() => this.bidder().status);
  protected readonly steps = computed(() => {
    const next = nextBidderStatuses(this.bidder());
    return BIDDER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.bidder().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextBidderStatuses({
      ...this.bidder(),
      status: this.looking(),
    });
    return BIDDER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
