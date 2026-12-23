import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  POLICY_STATUSES,
  Policy,
  nextPolicyStatuses,
} from '@marketplace/entities/policy/model';

/** Every status one policy can have, where it is now and what may come next. */
@Component({
  selector: 'entity-policy-flow',
  imports: [TextPipe],
  templateUrl: './policy-flow.html',
  styleUrl: './policy-flow.scss',
})
export class PolicyFlow {
  readonly policy = input.required<Policy>();

  protected readonly looking = linkedSignal(() => this.policy().status);
  protected readonly steps = computed(() => {
    const next = nextPolicyStatuses(this.policy());
    return POLICY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.policy().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPolicyStatuses({
      ...this.policy(),
      status: this.looking(),
    });
    return POLICY_STATUSES.filter(({ value }) => next.includes(value));
  });
}
