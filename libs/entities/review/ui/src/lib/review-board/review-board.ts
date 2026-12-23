import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { REVIEW_STATUSES, Review } from '@marketplace/entities/review/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewTitlePipe } from '../review-title-pipe';

/** Reviews in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-review-board',
  imports: [DatePipe, MarketLink, NumberPipe, ReviewTitlePipe, TextPipe],
  templateUrl: './review-board.html',
  styleUrl: './review-board.scss',
})
export class ReviewBoard {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    REVIEW_STATUSES.map((status) => {
      const all = this.reviews().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.helpful ?? 0), 0),
      };
    }),
  );
}
