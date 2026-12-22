import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewTitlePipe } from '../review-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-review-tile',
  imports: [
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    Rating,
    ReviewTitlePipe,
    TextPipe,
  ],
  templateUrl: './review-tile.html',
  styleUrl: './review-tile.scss',
})
export class ReviewTile {
  readonly review = input.required<Review>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
