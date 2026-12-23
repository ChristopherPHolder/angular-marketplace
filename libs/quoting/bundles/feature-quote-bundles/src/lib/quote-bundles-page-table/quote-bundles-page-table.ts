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
import { PriceList } from '@marketplace/entities/price-list/model';
import { PriceListLabel } from '@marketplace/entities/price-list/ui';
import { QuoteBundlesPageItem } from '../quote-bundles-page-item/quote-bundles-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'quoting-quote-bundles-page-table',
  imports: [
    DatePipe,
    NumberPipe,
    PriceListLabel,
    QuoteBundlesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './quote-bundles-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class QuoteBundlesPageTable {
  readonly items = input.required<readonly PriceList[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
