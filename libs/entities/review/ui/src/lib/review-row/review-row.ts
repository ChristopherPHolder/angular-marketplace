import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewLabel } from '../review-label/review-label';
import { ReviewTitlePipe } from '../review-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-review-row',
  imports: [
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    Rating,
    ReviewLabel,
    ReviewTitlePipe,
    TextPipe,
  ],
  templateUrl: './review-row.html',
  styleUrl: './review-row.scss',
})
export class ReviewRow {
  readonly review = input.required<Review>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
