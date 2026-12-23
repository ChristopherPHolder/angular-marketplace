import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';
import {
  CustomersToTellOptions,
  readCustomersToTellOptions,
} from '../customers-to-tell-options';

/** Buyers who should hear about a delay. */
@Component({
  selector: 'fulfilment-customers-to-tell-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderRow, TextPipe],
  templateUrl: './customers-to-tell-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class CustomersToTellWidget {
  private readonly widget = injectWidget<CustomersToTellOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BackordersStore);
  protected readonly options = readCustomersToTellOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: 'expectedAt',
    filters: { status: 'paid' },
    pageSize: this.options.count,
  }));
}
