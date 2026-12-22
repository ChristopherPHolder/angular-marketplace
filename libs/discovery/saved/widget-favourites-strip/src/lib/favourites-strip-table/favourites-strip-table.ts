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
import { FavouritesStripOptions } from '../favourites-strip-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'discovery-favourites-strip-table',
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
  templateUrl: './favourites-strip-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class FavouritesStripTable {
  readonly options = input.required<FavouritesStripOptions>();
  readonly listings = input.required<readonly Listing[]>();

  protected readonly perOptions = LISTING_PER_OPTIONS;
}
