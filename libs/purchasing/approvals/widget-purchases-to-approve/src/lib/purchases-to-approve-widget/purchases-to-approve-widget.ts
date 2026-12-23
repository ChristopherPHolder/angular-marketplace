import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { ApprovalsStore } from '@marketplace/purchasing/approvals/data-access';
import {
  PurchasesToApproveOptions,
  readPurchasesToApproveOptions,
} from '../purchases-to-approve-options';

/** Orders that need somebody to say yes. */
@Component({
  selector: 'purchasing-purchases-to-approve-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PurchaseOrderRow,
    TextPipe,
  ],
  templateUrl: './purchases-to-approve-widget.html',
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
export class PurchasesToApproveWidget {
  private readonly widget = injectWidget<PurchasesToApproveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApprovalsStore);
  protected readonly options = readPurchasesToApproveOptions(
    this.widget.options,
  );
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
