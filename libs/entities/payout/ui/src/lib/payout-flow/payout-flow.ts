import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PAYOUT_STATUSES,
  Payout,
  nextPayoutStatuses,
} from '@marketplace/entities/payout/model';

/** Every status one payout can have, where it is now and what may come next. */
@Component({
  selector: 'entity-payout-flow',
  imports: [TextPipe],
  templateUrl: './payout-flow.html',
  styleUrl: './payout-flow.scss',
})
export class PayoutFlow {
  readonly payout = input.required<Payout>();

  protected readonly looking = linkedSignal(() => this.payout().status);
  protected readonly steps = computed(() => {
    const next = nextPayoutStatuses(this.payout());
    return PAYOUT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.payout().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPayoutStatuses({
      ...this.payout(),
      status: this.looking(),
    });
    return PAYOUT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
