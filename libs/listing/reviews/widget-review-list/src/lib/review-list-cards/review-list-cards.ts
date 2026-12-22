import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Review } from '@marketplace/entities/review/model';
import { ReviewCard } from '@marketplace/entities/review/ui';
import { ReviewListOptions } from '../review-list-options';

/** One card for each. */
@Component({
  selector: 'listing-review-list-cards',
  imports: [ReviewCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of reviews(); track item.id) {
      <li><entity-review-card [review]="item" /></li>
    }
  </ul>`,
  styleUrl: './review-list-cards.scss',
})
export class ReviewListCards {
  readonly options = input.required<ReviewListOptions>();
  readonly reviews = input.required<readonly Review[]>();
}
