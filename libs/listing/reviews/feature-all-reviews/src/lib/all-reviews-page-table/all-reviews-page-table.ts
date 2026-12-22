import { Component, computed, input, output } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SortHeader,
  Table,
  TableContainer,
  TableSort,
} from '@marketplace/design-system/table';
import {
  REVIEW_STATUSES,
  Review,
  reviewOption,
} from '@marketplace/entities/review/model';
import { AllReviewsPageItem } from '../all-reviews-page-item/all-reviews-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'listing-all-reviews-page-table',
  imports: [
    AllReviewsPageItem,
    Badge,
    DatePipe,
    NumberPipe,
    SortHeader,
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
  /** `total` for the lowest first, `-total` for the highest. */
  readonly sort = input('');
  readonly sortChange = output<string>();

  protected readonly tableSort = computed(
    (): TableSort => ({
      column: this.sort().replace('-', ''),
      direction: this.sort().startsWith('-') ? 'descending' : 'ascending',
    }),
  );

  protected statusOf(review: Review) {
    return reviewOption(REVIEW_STATUSES, review.status);
  }

  protected sortBy(sort: TableSort | undefined): void {
    this.sortChange.emit(
      sort ? `${sort.direction === 'descending' ? '-' : ''}${sort.column}` : '',
    );
  }
}
