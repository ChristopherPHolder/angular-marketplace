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
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';
import { OverstockOptions, readOverstockOptions } from '../overstock-options';

/** Stock with the most on the shelf. */
@Component({
  selector: 'planning-overstock-widget',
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
  templateUrl: './overstock-widget.html',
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
export class OverstockWidget {
  private readonly widget = injectWidget<OverstockOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InventoryTargetsStore);
  protected readonly options = readOverstockOptions(this.widget.options);
  protected readonly stockItems = this.store.stockItems(() => ({
    sort: '-quantity',
    pageSize: this.options.count,
  }));
}
