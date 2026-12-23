import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  REVIEW_STATUSES,
  Review,
  nextReviewStatuses,
} from '@marketplace/entities/review/model';

/** Every status one review can have, where it is now and what may come next. */
@Component({
  selector: 'entity-review-flow',
  imports: [TextPipe],
  templateUrl: './review-flow.html',
  styleUrl: './review-flow.scss',
})
export class ReviewFlow {
  readonly review = input.required<Review>();

  protected readonly looking = linkedSignal(() => this.review().status);
  protected readonly steps = computed(() => {
    const next = nextReviewStatuses(this.review());
    return REVIEW_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.review().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextReviewStatuses({
      ...this.review(),
      status: this.looking(),
    });
    return REVIEW_STATUSES.filter(({ value }) => next.includes(value));
  });
}
