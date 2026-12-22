import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Rating } from '@marketplace/design-system/rating';
import {
  REVIEW_STATUSES,
  Review,
  reviewOption,
} from '@marketplace/entities/review/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-review-summary',
  imports: [Badge, DatePipe, Icon, Image, NumberPipe, Rating, TextPipe],
  templateUrl: './review-summary.html',
  styleUrl: './review-summary.scss',
})
export class ReviewSummary {
  readonly review = input.required<Review>();

  protected readonly status = computed(() =>
    reviewOption(REVIEW_STATUSES, this.review().status),
  );
}
