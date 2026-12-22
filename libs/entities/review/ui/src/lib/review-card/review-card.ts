import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  REVIEW_STATUSES,
  Review,
  reviewOption,
  reviewTitle,
} from '@marketplace/entities/review/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewHighlight } from '../review-highlight/review-highlight';

/** Review for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-review-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ReviewHighlight,
    TextPipe,
  ],
  templateUrl: './review-card.html',
  styleUrl: './review-card.scss',
})
export class ReviewCard {
  readonly review = input.required<Review>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => reviewTitle(this.review()));
  protected readonly status = computed(() =>
    reviewOption(REVIEW_STATUSES, this.review().status),
  );
}
