import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

import { ReviewBoard } from '../review-board/review-board';
import { ReviewMonth } from '../review-month/review-month';
import { ReviewTimeline } from '../review-timeline/review-timeline';
import { ReviewComparison } from '../review-comparison/review-comparison';
import { ReviewBreakdown } from '../review-breakdown/review-breakdown';
import { ReviewFigures } from '../review-figures/review-figures';
import { ReviewWall } from '../review-wall/review-wall';
import { ReviewListSheet } from '../review-list-sheet/review-list-sheet';
import { ReviewBulk } from '../review-bulk/review-bulk';

/** The reviews of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-review-ways',
  imports: [
    ReviewBoard,
    ReviewBreakdown,
    ReviewBulk,
    ReviewComparison,
    ReviewFigures,
    ReviewListSheet,
    ReviewMonth,
    ReviewTimeline,
    ReviewWall,
    TextPipe,
  ],
  templateUrl: './review-ways.html',
  styleUrl: './review-ways.scss',
})
export class ReviewWays {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Review['status'];
  }>();

  protected readonly way = signal('list');
}
