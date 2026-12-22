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
import { Review } from '@marketplace/entities/review/model';
import { ReviewLabel } from '@marketplace/entities/review/ui';
import { AllReviewsPageItem } from '../all-reviews-page-item/all-reviews-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'listing-all-reviews-page-table',
  imports: [
    AllReviewsPageItem,
    DatePipe,
    NumberPipe,
    ReviewLabel,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './all-reviews-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class AllReviewsPageTable {
  readonly items = input.required<readonly Review[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
