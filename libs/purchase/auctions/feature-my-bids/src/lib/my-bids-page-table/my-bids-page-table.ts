import { Component, input, model } from '@angular/core';
import {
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
import { Bid } from '@marketplace/entities/bid/model';
import { BidLabel } from '@marketplace/entities/bid/ui';
import { MyBidsPageItem } from '../my-bids-page-item/my-bids-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'purchase-my-bids-page-table',
  imports: [
    BidLabel,
    DatePipe,
    MoneyPipe,
    MyBidsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './my-bids-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class MyBidsPageTable {
  readonly items = input.required<readonly Bid[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
