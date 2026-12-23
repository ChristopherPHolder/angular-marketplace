import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  PurchaseOrderLabel,
  PurchaseOrderTitlePipe,
} from '@marketplace/entities/purchase-order/ui';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import {
  UnconfirmedReceiptsOptions,
  readUnconfirmedReceiptsOptions,
} from '../unconfirmed-receipts-options';

/** Orders that came in only partly, or nobody confirmed. */
@Component({
  selector: 'procurement-unconfirmed-receipts-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unconfirmed-receipts-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((purchaseOrders.hasValue() && !purchaseOrders.value().items.length))`,
  },
})
export class UnconfirmedReceiptsWidget {
  private readonly widget = injectWidget<UnconfirmedReceiptsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GoodsReceiptStore);
  protected readonly options = readUnconfirmedReceiptsOptions(
    this.widget.options,
  );
  protected readonly purchaseOrders = this.store.purchaseOrders(() => ({
    sort: 'expectedAt',
    filters: { status: 'partly-received' },
    pageSize: this.options.count,
  }));
}
