import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import {
  BrokenPromisesOptions,
  readBrokenPromisesOptions,
} from '../broken-promises-options';

/** Orders that came back. */
@Component({
  selector: 'fulfilment-broken-promises-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderRow, TextPipe],
  templateUrl: './broken-promises-widget.html',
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
export class BrokenPromisesWidget {
  private readonly widget = injectWidget<BrokenPromisesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityPromiseStore);
  protected readonly options = readBrokenPromisesOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: '-placedAt',
    filters: { status: 'returned' },
    pageSize: this.options.count,
  }));
}
