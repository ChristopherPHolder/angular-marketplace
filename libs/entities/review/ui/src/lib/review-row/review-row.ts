import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  REVIEW_STATUSES,
  Review,
  reviewOption,
  reviewTitle,
} from '@marketplace/entities/review/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-review-row',
  imports: [Badge, CardLink, Icon, MarketLink, NumberPipe, Rating, TextPipe],
  templateUrl: './review-row.html',
  styleUrl: './review-row.scss',
})
export class ReviewRow {
  readonly review = input.required<Review>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => reviewTitle(this.review()));
  protected readonly status = computed(() =>
    reviewOption(REVIEW_STATUSES, this.review().status),
  );
}
