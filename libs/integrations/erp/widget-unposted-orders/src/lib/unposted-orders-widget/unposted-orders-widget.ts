import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ORDER_DELIVERY_MODE_OPTIONS } from '@marketplace/entities/order/model';
import { OrderLabel, OrderTitlePipe } from '@marketplace/entities/order/ui';
import { ErpStore } from '@marketplace/integrations/erp/data-access';
import {
  UnpostedOrdersOptions,
  readUnpostedOrdersOptions,
} from '../unposted-orders-options';

/** Paid orders the books don’t know about yet. */
@Component({
  selector: 'integrations-unposted-orders-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    OrderLabel,
    OrderTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unposted-orders-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class UnpostedOrdersWidget {
  private readonly widget = injectWidget<UnpostedOrdersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ErpStore);
  protected readonly options = readUnpostedOrdersOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: 'placedAt',
    filters: { status: 'paid' },
    pageSize: this.options.count,
  }));
  protected readonly deliveryModeOptions = ORDER_DELIVERY_MODE_OPTIONS;
}
