import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';

/** What people look for in a review. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-review-highlight',
  imports: [Icon, Rating, TextPipe],
  templateUrl: './review-highlight.html',
  styleUrl: './review-highlight.scss',
})
export class ReviewHighlight {
  readonly review = input.required<Review>();
}
