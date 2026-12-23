import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';
import {
  LateDeliveriesOptions,
  readLateDeliveriesOptions,
} from '../late-deliveries-options';

/** Orders that should be here by now. */
@Component({
  selector: 'purchasing-late-deliveries-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PurchaseOrderRow,
    TextPipe,
  ],
  templateUrl: './late-deliveries-widget.html',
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
export class LateDeliveriesWidget {
  private readonly widget = injectWidget<LateDeliveriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PurchaseOrdersStore);
  protected readonly options = readLateDeliveriesOptions(this.widget.options);
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'ordered' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.purchaseOrders.hasValue()
      ? (this.purchaseOrders.value()?.items ?? [])
      : [];
    const fitting = all.filter(
      ({ expectedAt }) => expectedAt < new Date().toISOString(),
    );
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
