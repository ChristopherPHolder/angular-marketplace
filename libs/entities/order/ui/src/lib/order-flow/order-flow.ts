import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ORDER_STATUSES,
  Order,
  nextOrderStatuses,
} from '@marketplace/entities/order/model';

/** Every status one order can have, where it is now and what may come next. */
@Component({
  selector: 'entity-order-flow',
  imports: [TextPipe],
  templateUrl: './order-flow.html',
  styleUrl: './order-flow.scss',
})
export class OrderFlow {
  readonly order = input.required<Order>();

  protected readonly looking = linkedSignal(() => this.order().status);
  protected readonly steps = computed(() => {
    const next = nextOrderStatuses(this.order());
    return ORDER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.order().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextOrderStatuses({ ...this.order(), status: this.looking() });
    return ORDER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
