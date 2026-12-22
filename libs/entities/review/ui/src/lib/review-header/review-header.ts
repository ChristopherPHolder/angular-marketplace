import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';

import { ReviewHighlight } from '../review-highlight/review-highlight';
import { ReviewLabel } from '../review-label/review-label';
import { ReviewTitlePipe } from '../review-title-pipe';

/** The top of a page about one review. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-review-header',
  imports: [
    Icon,
    NumberPipe,
    Rating,
    ReviewHighlight,
    ReviewLabel,
    ReviewTitlePipe,
    TextPipe,
  ],
  templateUrl: './review-header.html',
  styleUrl: './review-header.scss',
})
export class ReviewHeader {
  readonly review = input.required<Review>();
}
