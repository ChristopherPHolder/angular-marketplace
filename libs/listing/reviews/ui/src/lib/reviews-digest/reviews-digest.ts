import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Review } from '@marketplace/entities/review/model';
import { ReviewTitlePipe } from '@marketplace/entities/review/ui';

/** How many reviews there are, and which came last. Fits in a corner. */
@Component({
  selector: 'listing-reviews-digest',
  imports: [NumberPipe, ReviewTitlePipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'reviews' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (review of newest(); track review.id) {
          <li>{{ review | reviewTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class ReviewsDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly Review[]>([]);
}
