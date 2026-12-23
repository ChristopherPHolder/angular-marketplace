import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SUBSCRIPTION_STATUSES,
  Subscription,
  nextSubscriptionStatuses,
} from '@marketplace/entities/subscription/model';

/** Every status one subscription can have, where it is now and what may come next. */
@Component({
  selector: 'entity-subscription-flow',
  imports: [TextPipe],
  templateUrl: './subscription-flow.html',
  styleUrl: './subscription-flow.scss',
})
export class SubscriptionFlow {
  readonly subscription = input.required<Subscription>();

  protected readonly looking = linkedSignal(() => this.subscription().status);
  protected readonly steps = computed(() => {
    const next = nextSubscriptionStatuses(this.subscription());
    return SUBSCRIPTION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.subscription().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSubscriptionStatuses({
      ...this.subscription(),
      status: this.looking(),
    });
    return SUBSCRIPTION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
