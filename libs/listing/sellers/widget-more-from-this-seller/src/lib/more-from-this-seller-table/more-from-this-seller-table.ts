import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  LISTING_PER_OPTIONS,
  Listing,
} from '@marketplace/entities/listing/model';
import {
  ListingLabel,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { MoreFromThisSellerOptions } from '../more-from-this-seller-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'listing-more-from-this-seller-table',
  imports: [
    ChoicePipe,
    Link,
    ListingLabel,
    ListingTitlePipe,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './more-from-this-seller-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class MoreFromThisSellerTable {
  readonly options = input.required<MoreFromThisSellerOptions>();
  readonly listings = input.required<readonly Listing[]>();

  protected readonly perOptions = LISTING_PER_OPTIONS;
}
