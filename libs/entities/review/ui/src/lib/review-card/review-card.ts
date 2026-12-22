import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Review } from '@marketplace/entities/review/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewHighlight } from '../review-highlight/review-highlight';
import { ReviewLabel } from '../review-label/review-label';
import { ReviewTitlePipe } from '../review-title-pipe';

/** Review for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-review-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ReviewHighlight,
    ReviewLabel,
    ReviewTitlePipe,
    TextPipe,
  ],
  templateUrl: './review-card.html',
  styleUrl: './review-card.scss',
})
export class ReviewCard {
  readonly review = input.required<Review>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
