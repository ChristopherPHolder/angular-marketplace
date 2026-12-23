import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** Purchase orders in the order of expected, month by month. */
@Component({
  selector: 'entity-purchase-order-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PurchaseOrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './purchase-order-timeline.html',
  styleUrl: './purchase-order-timeline.scss',
})
export class PurchaseOrderTimeline {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.purchaseOrders()
      .filter((one) => one.expectedAt)
      .sort((a, b) => (a.expectedAt ?? '').localeCompare(b.expectedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, PurchaseOrder[]>();
    for (const one of dated) {
      const month = (one.expectedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
