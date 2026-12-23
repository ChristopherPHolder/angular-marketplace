import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';
import {
  IncomingStockOptions,
  readIncomingStockOptions,
} from '../incoming-stock-options';

/** Orders to suppliers that are on the way. */
@Component({
  selector: 'fulfilment-incoming-stock-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PurchaseOrderRow,
    TextPipe,
  ],
  templateUrl: './incoming-stock-widget.html',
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
export class IncomingStockWidget {
  private readonly widget = injectWidget<IncomingStockOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BackordersStore);
  protected readonly options = readIncomingStockOptions(this.widget.options);
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'ordered' },
    pageSize: this.options.count,
  }));
}
