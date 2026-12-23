import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

import { ReviewLabel } from '../review-label/review-label';
import { ReviewTitlePipe } from '../review-title-pipe';

/** One review on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-review-print-sheet',
  imports: [DatePipe, NumberPipe, ReviewLabel, ReviewTitlePipe, TextPipe],
  templateUrl: './review-print-sheet.html',
  styleUrl: './review-print-sheet.scss',
})
export class ReviewPrintSheet {
  readonly review = input.required<Review>();

  protected print(): void {
    globalThis.print?.();
  }
}
