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
import { PaymentMethodsByCountryPageItem } from '../payment-methods-by-country-page-item/payment-methods-by-country-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'cross-border-payment-methods-by-country-page-table',
  imports: [
    DatePipe,
    MarketLabel,
    NumberPipe,
    PaymentMethodsByCountryPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './payment-methods-by-country-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class PaymentMethodsByCountryPageTable {
  readonly items = input.required<readonly Market[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
