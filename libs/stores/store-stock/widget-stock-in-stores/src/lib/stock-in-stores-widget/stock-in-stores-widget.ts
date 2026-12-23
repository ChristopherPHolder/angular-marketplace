import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  StockItemLabel,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';
import { StoreStockStore } from '@marketplace/stores/store-stock/data-access';
import {
  StockInStoresOptions,
  readStockInStoresOptions,
} from '../stock-in-stores-options';

/** What is on the shelves, the most first. */
@Component({
  selector: 'stores-stock-in-stores-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    StockItemLabel,
    StockItemTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stock-in-stores-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class StockInStoresWidget {
  private readonly widget = injectWidget<StockInStoresOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StoreStockStore);
  protected readonly options = readStockInStoresOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: '-quantity',
    pageSize: this.options.count,
  }));
}
