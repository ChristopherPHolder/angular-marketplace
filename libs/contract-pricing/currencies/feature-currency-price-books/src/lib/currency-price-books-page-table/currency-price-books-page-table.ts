import { Component, input, model } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { Market } from '@marketplace/entities/market/model';
import { MarketLabel } from '@marketplace/entities/market/ui';
import { CurrencyPriceBooksPageItem } from '../currency-price-books-page-item/currency-price-books-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'contract-pricing-currency-price-books-page-table',
  imports: [
    CurrencyPriceBooksPageItem,
    DatePipe,
    MarketLabel,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './currency-price-books-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class CurrencyPriceBooksPageTable {
  readonly items = input.required<readonly Market[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
