import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Rating } from '@marketplace/design-system/rating';
import { RatingSummaryOfReviews } from '../rating-summary-of-reviews';

/** How many gave how many stars. */
@Component({
  selector: 'listing-rating-summary-breakdown',
  imports: [NumberPipe, Progress, Rating, TextPipe],
  template: `<div class="both">
    <p>
      <strong>{{ summary().average | number }}</strong>
      <ds-rating
        [value]="summary().average"
        [label]="
          '{rating} out of 5 stars' | text: { rating: summary().average }
        "
      />
      <span>{{ '{count} reviews' | text: { count: summary().total } }}</span>
    </p>
    <ul>
      @for (row of summary().rows; track row.stars) {
        <li>
          <span>{{ '{count} stars' | text: { count: row.stars } }}</span>
          <ds-progress
            [label]="'{count} stars' | text: { count: row.stars }"
            [value]="row.count"
            [max]="summary().total"
          />
          <span>{{ row.count | number }}</span>
        </li>
      }
    </ul>
  </div>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .both {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    @container (width >= 34rem) {
      .both {
        grid-template-columns: auto 1fr;
      }
    }
    p {
      display: grid;
      justify-items: start;
      align-content: center;
      gap: var(--space);
      margin: 0;
    }
    strong {
      font: 700 3rem / 1 var(--font-heading);
    }
    p span {
      color: var(--color-text-muted);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
    }
    li {
      display: grid;
      grid-template-columns: minmax(3rem, auto) 1fr minmax(2.5rem, auto);
      align-items: center;
      gap: calc(var(--space) * 3);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class RatingSummaryBreakdown {
  readonly summary = input.required<RatingSummaryOfReviews>();
}
