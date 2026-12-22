import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Review, reviewTitle } from '@marketplace/entities/review/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-review-label',
  imports: [Icon, MarketLink],
  templateUrl: './review-label.html',
  styleUrl: './review-label.scss',
})
export class ReviewLabel {
  readonly review = input.required<Review>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => reviewTitle(this.review()));
}
