import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  PurchaseOrderLabel,
  PurchaseOrderTitlePipe,
} from '@marketplace/entities/purchase-order/ui';
import { SupplyStore } from '@marketplace/planning/supply/data-access';
import {
  ShortfallAheadOptions,
  readShortfallAheadOptions,
} from '../shortfall-ahead-options';

/** Orders that still wait for approval. */
@Component({
  selector: 'planning-shortfall-ahead-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './shortfall-ahead-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((purchaseOrders.hasValue() && !purchaseOrders.value().items.length))`,
  },
})
export class ShortfallAheadWidget {
  private readonly widget = injectWidget<ShortfallAheadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplyStore);
  protected readonly options = readShortfallAheadOptions(this.widget.options);
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
