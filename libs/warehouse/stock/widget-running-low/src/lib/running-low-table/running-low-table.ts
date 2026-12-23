import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemLabel,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';
import { RunningLowOptions } from '../running-low-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'warehouse-running-low-table',
  imports: [
    DatePipe,
    Link,
    MarketLink,
    MoneyPipe,
    StockItemLabel,
    StockItemTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './running-low-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class RunningLowTable {
  readonly options = input.required<RunningLowOptions>();
  readonly stockItems = input.required<readonly StockItem[]>();
}
