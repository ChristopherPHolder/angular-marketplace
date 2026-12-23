import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CLAIM_STATUSES,
  Claim,
  nextClaimStatuses,
} from '@marketplace/entities/claim/model';

/** Every status one claim can have, where it is now and what may come next. */
@Component({
  selector: 'entity-claim-flow',
  imports: [TextPipe],
  templateUrl: './claim-flow.html',
  styleUrl: './claim-flow.scss',
})
export class ClaimFlow {
  readonly claim = input.required<Claim>();

  protected readonly looking = linkedSignal(() => this.claim().status);
  protected readonly steps = computed(() => {
    const next = nextClaimStatuses(this.claim());
    return CLAIM_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.claim().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextClaimStatuses({ ...this.claim(), status: this.looking() });
    return CLAIM_STATUSES.filter(({ value }) => next.includes(value));
  });
}
