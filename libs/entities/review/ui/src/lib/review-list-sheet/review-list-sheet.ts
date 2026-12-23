import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

import { ReviewTitlePipe } from '../review-title-pipe';

/** All reviews as one table for paper, with sums below. */
@Component({
  selector: 'entity-review-list-sheet',
  imports: [DatePipe, NumberPipe, ReviewTitlePipe, TextPipe],
  templateUrl: './review-list-sheet.html',
  styleUrl: './review-list-sheet.scss',
})
export class ReviewListSheet {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.reviews();
    return {
      helpful: all.reduce((total, one) => total + (one.helpful ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
