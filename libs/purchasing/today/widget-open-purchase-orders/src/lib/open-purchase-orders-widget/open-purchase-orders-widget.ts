import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { TodayStore } from '@marketplace/purchasing/today/data-access';
import {
  OpenPurchaseOrdersOptions,
  readOpenPurchaseOrdersOptions,
} from '../open-purchase-orders-options';
import { OpenPurchaseOrdersTable } from '../open-purchase-orders-table/open-purchase-orders-table';

/** Orders to suppliers that have not arrived. */
@Component({
  selector: 'purchasing-open-purchase-orders-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    OpenPurchaseOrdersTable,
    PurchaseOrderRow,
    TextPipe,
  ],
  templateUrl: './open-purchase-orders-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((purchaseOrders.hasValue() && !purchaseOrders.value().items.length))`,
  },
})
export class OpenPurchaseOrdersWidget {
  private readonly widget = injectWidget<OpenPurchaseOrdersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly design = this.widget.design ?? 'table';
  protected readonly options = readOpenPurchaseOrdersOptions(
    this.widget.options,
  );
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'ordered' },
    pageSize: this.options.count,
  }));
}
