import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { SupplierPortalStore } from '@marketplace/sourcing/supplier-portal/data-access';
import {
  UnconfirmedOrdersOptions,
  readUnconfirmedOrdersOptions,
} from '../unconfirmed-orders-options';

/** Orders the supplier has not confirmed. */
@Component({
  selector: 'sourcing-unconfirmed-orders-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PurchaseOrderRow,
    TextPipe,
  ],
  templateUrl: './unconfirmed-orders-widget.html',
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
export class UnconfirmedOrdersWidget {
  private readonly widget = injectWidget<UnconfirmedOrdersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierPortalStore);
  protected readonly options = readUnconfirmedOrdersOptions(
    this.widget.options,
  );
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
