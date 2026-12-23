import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** What happened to one purchase order and what is still ahead, from its dates. */
@Component({
  selector: 'entity-purchase-order-activity',
  imports: [DatePipe, NumberPipe, PurchaseOrderTitlePipe, TextPipe],
  templateUrl: './purchase-order-activity.html',
  styleUrl: './purchase-order-activity.scss',
})
export class PurchaseOrderActivity {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Expected', at: this.purchaseOrder().expectedAt },
      { label: 'Made', at: this.purchaseOrder().createdAt },
      { label: 'Arrived on', at: this.purchaseOrder().receivedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
