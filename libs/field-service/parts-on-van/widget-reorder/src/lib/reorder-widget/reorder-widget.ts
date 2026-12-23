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
  StockItemLabel,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';
import { PartsOnVanStore } from '@marketplace/field-service/parts-on-van/data-access';
import { ReorderOptions, readReorderOptions } from '../reorder-options';

/** Parts whose reorder point is near. */
@Component({
  selector: 'field-service-reorder-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    StockItemLabel,
    StockItemTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './reorder-widget.html',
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
export class ReorderWidget {
  private readonly widget = injectWidget<ReorderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PartsOnVanStore);
  protected readonly options = readReorderOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: 'quantity',
    filters: { status: 'available' },
    pageSize: this.options.count,
  }));
}
