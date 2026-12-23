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
import {
  LISTING_PER_OPTIONS,
  Listing,
} from '@marketplace/entities/listing/model';
import { ListingLabel } from '@marketplace/entities/listing/ui';
import { ClosuresPageItem } from '../closures-page-item/closures-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'seller-success-closures-page-table',
  imports: [
    ChoicePipe,
    ClosuresPageItem,
    DatePipe,
    ListingLabel,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './closures-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ClosuresPageTable {
  readonly items = input.required<readonly Listing[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly perOptions = LISTING_PER_OPTIONS;
}
