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
import { MatchCandidatesPageItem } from '../match-candidates-page-item/match-candidates-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'catalog-ops-match-candidates-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    ListingLabel,
    MatchCandidatesPageItem,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './match-candidates-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class MatchCandidatesPageTable {
  readonly items = input.required<readonly Listing[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly perOptions = LISTING_PER_OPTIONS;
}
