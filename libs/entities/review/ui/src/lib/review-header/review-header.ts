import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  REVIEW_STATUSES,
  Review,
  reviewOption,
  reviewTitle,
} from '@marketplace/entities/review/model';

import { ReviewHighlight } from '../review-highlight/review-highlight';

/** The top of a page about one review. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-review-header',
  imports: [Badge, Icon, NumberPipe, Rating, ReviewHighlight, TextPipe],
  templateUrl: './review-header.html',
  styleUrl: './review-header.scss',
})
export class ReviewHeader {
  readonly review = input.required<Review>();

  protected readonly title = computed(() => reviewTitle(this.review()));
  protected readonly status = computed(() =>
    reviewOption(REVIEW_STATUSES, this.review().status),
  );
}
