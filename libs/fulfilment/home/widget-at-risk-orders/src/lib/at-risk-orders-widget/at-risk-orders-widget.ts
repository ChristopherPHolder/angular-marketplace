import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { HomeStore } from '@marketplace/fulfilment/home/data-access';
import {
  AtRiskOrdersOptions,
  readAtRiskOrdersOptions,
} from '../at-risk-orders-options';

/** Orders that should arrive soonest. */
@Component({
  selector: 'fulfilment-at-risk-orders-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    OrderRow,
    TextPipe,
  ],
  templateUrl: './at-risk-orders-widget.html',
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
export class AtRiskOrdersWidget {
  private readonly widget = injectWidget<AtRiskOrdersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readAtRiskOrdersOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'preparing' },
    pageSize: this.options.count,
  }));
}
