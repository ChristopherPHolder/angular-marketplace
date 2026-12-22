import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  REVIEW_STATUSES,
  Review,
  reviewOption,
} from '@marketplace/entities/review/model';

/** Where it stands, in a word and a color: in review, published, hidden, rejected. */
@Component({
  selector: 'entity-review-label',
  imports: [Badge, TextPipe],
  templateUrl: './review-label.html',
  styleUrl: './review-label.scss',
})
export class ReviewLabel {
  readonly review = input.required<Review>();

  protected readonly status = computed(() =>
    reviewOption(REVIEW_STATUSES, this.review().status),
  );
}
