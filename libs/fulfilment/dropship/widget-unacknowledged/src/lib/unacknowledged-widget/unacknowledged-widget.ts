import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ORDER_DELIVERY_MODE_OPTIONS } from '@marketplace/entities/order/model';
import { OrderLabel, OrderTitlePipe } from '@marketplace/entities/order/ui';
import { DropshipStore } from '@marketplace/fulfilment/dropship/data-access';
import {
  UnacknowledgedOptions,
  readUnacknowledgedOptions,
} from '../unacknowledged-options';

/** Orders a supplier has not confirmed. */
@Component({
  selector: 'fulfilment-unacknowledged-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    OrderLabel,
    OrderTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unacknowledged-widget.html',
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
export class UnacknowledgedWidget {
  private readonly widget = injectWidget<UnacknowledgedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DropshipStore);
  protected readonly options = readUnacknowledgedOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: 'placedAt',
    filters: { status: 'placed' },
    pageSize: this.options.count,
  }));
  protected readonly deliveryModeOptions = ORDER_DELIVERY_MODE_OPTIONS;
}
