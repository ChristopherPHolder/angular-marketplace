import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

import { ReviewDetailPanel } from '../review-detail-panel/review-detail-panel';
import { ReviewPrintSheet } from '../review-print-sheet/review-print-sheet';
import { ReviewQuickEdit } from '../review-quick-edit/review-quick-edit';
import { ReviewActivity } from '../review-activity/review-activity';
import { ReviewFlow } from '../review-flow/review-flow';

/** More ways to look at one review. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-review-inspector',
  imports: [
    ReviewActivity,
    ReviewDetailPanel,
    ReviewFlow,
    ReviewPrintSheet,
    ReviewQuickEdit,
    TextPipe,
  ],
  templateUrl: './review-inspector.html',
  styleUrl: './review-inspector.scss',
})
export class ReviewInspector {
  readonly review = input.required<Review>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Review>>();

  protected readonly way = signal('');
}
