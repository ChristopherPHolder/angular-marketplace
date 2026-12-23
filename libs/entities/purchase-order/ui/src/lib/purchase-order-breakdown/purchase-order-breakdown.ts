import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
} from '@marketplace/entities/purchase-order/model';

/** How many purchase orders there are of each kind and what they add up to. */
@Component({
  selector: 'entity-purchase-order-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './purchase-order-breakdown.html',
  styleUrl: './purchase-order-breakdown.scss',
})
export class PurchaseOrderBreakdown {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      PURCHASE_ORDER_STATUSES;
    const all = this.purchaseOrders();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.purchaseOrders().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
}
