import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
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
import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';
import { SellerLabel } from '@marketplace/entities/seller/ui';
import { HealthIssuesPageItem } from '../health-issues-page-item/health-issues-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'seller-success-health-issues-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    HealthIssuesPageItem,
    NumberPipe,
    SellerLabel,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './health-issues-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class HealthIssuesPageTable {
  readonly items = input.required<readonly Seller[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = SELLER_KIND_OPTIONS;
}
