import { Component, input } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  Listing,
  LISTING_KIND,
  LISTING_PER_OPTIONS,
} from '@marketplace/entities/listing/model';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'search-result-list-table',
  imports: [
    ChoicePipe,
    KindLabel,
    Link,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './result-list-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class ResultListTable {
  protected readonly listingKind = LISTING_KIND;
  readonly listings = input.required<readonly Listing[]>();

  protected readonly perOptions = LISTING_PER_OPTIONS;
}
