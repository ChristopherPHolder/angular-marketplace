import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { SplitsStore } from '@marketplace/fulfilment/splits/data-access';
import {
  AvoidableSplitsOptions,
  readAvoidableSplitsOptions,
} from '../avoidable-splits-options';

/** Paid orders that could still go as one. */
@Component({
  selector: 'fulfilment-avoidable-splits-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    OrderRow,
    TextPipe,
  ],
  templateUrl: './avoidable-splits-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class AvoidableSplitsWidget {
  private readonly widget = injectWidget<AvoidableSplitsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SplitsStore);
  protected readonly options = readAvoidableSplitsOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: 'placedAt',
    filters: { status: 'paid' },
    pageSize: this.options.count,
  }));
}
