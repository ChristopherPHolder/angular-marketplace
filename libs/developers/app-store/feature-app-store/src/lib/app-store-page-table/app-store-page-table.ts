import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { APP_CATEGORY_OPTIONS, App } from '@marketplace/entities/app/model';
import { AppLabel } from '@marketplace/entities/app/ui';
import { AppStorePageItem } from '../app-store-page-item/app-store-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'developers-app-store-page-table',
  imports: [
    AppLabel,
    AppStorePageItem,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './app-store-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class AppStorePageTable {
  readonly items = input.required<readonly App[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly categoryOptions = APP_CATEGORY_OPTIONS;
}
