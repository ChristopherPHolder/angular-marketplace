import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';

import { ReviewLabel } from '../review-label/review-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-review-summary',
  imports: [DatePipe, Icon, Image, NumberPipe, Rating, ReviewLabel, TextPipe],
  templateUrl: './review-summary.html',
  styleUrl: './review-summary.scss',
})
export class ReviewSummary {
  readonly review = input.required<Review>();
}
