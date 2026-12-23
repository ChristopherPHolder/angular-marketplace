import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Store } from '@marketplace/entities/store/model';
import { StoreLabel, StoreTitlePipe } from '@marketplace/entities/store/ui';
import { StoreStatusOptions } from '../store-status-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'stores-store-status-table',
  imports: [
    DatePipe,
    Link,
    MarketLink,
    NumberPipe,
    StoreLabel,
    StoreTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './store-status-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class StoreStatusTable {
  readonly options = input.required<StoreStatusOptions>();
  readonly stores = input.required<readonly Store[]>();
}
