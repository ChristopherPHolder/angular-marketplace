import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
  nextPurchaseOrderStatuses,
} from '@marketplace/entities/purchase-order/model';

/** Every status one purchase order can have, where it is now and what may come next. */
@Component({
  selector: 'entity-purchase-order-flow',
  imports: [TextPipe],
  templateUrl: './purchase-order-flow.html',
  styleUrl: './purchase-order-flow.scss',
})
export class PurchaseOrderFlow {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected readonly looking = linkedSignal(() => this.purchaseOrder().status);
  protected readonly steps = computed(() => {
    const next = nextPurchaseOrderStatuses(this.purchaseOrder());
    return PURCHASE_ORDER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.purchaseOrder().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPurchaseOrderStatuses({
      ...this.purchaseOrder(),
      status: this.looking(),
    });
    return PURCHASE_ORDER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
