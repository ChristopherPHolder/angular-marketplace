import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** All purchase orders as one table for paper, with sums below. */
@Component({
  selector: 'entity-purchase-order-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, PurchaseOrderTitlePipe, TextPipe],
  templateUrl: './purchase-order-list-sheet.html',
  styleUrl: './purchase-order-list-sheet.scss',
})
export class PurchaseOrderListSheet {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.purchaseOrders();
    return {
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.purchaseOrders().find((one) => one.total)?.total?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
