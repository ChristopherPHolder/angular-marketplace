import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
} from '@marketplace/entities/purchase-order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** Purchase orders in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-purchase-order-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PurchaseOrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './purchase-order-board.html',
  styleUrl: './purchase-order-board.scss',
})
export class PurchaseOrderBoard {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PURCHASE_ORDER_STATUSES.map((status) => {
      const all = this.purchaseOrders().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.purchaseOrders().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
}
