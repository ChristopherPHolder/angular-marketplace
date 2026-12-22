import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { RatingSummaryOfReviews } from '../rating-summary-of-reviews';

/** The average, in stars and in words. */
@Component({
  selector: 'listing-rating-summary-stars',
  imports: [Link, MarketLink, NumberPipe, Rating, TextPipe],
  template: `<p>
    <strong>{{ summary().average | number }}</strong>
    <ds-rating
      [value]="summary().average"
      [label]="'{rating} out of 5 stars' | text: { rating: summary().average }"
    />
    <a dsLink look="quiet" coreMarketLink="listing/reviews">{{
      '{count} reviews' | text: { count: summary().total }
    }}</a>
  </p>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin: 0;
    }
    strong {
      font: 700 2.5rem / 1 var(--font-heading);
    }
  `,
})
export class RatingSummaryStars {
  readonly summary = input.required<RatingSummaryOfReviews>();
}
