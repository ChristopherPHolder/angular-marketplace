import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import { Rating } from '@marketplace/design-system/rating';
import {
  RatingSummaryOfReviews,
  RatingSummaryOfTopic,
} from '../rating-summary-of-reviews';

/** What people write about, and how content they are with it. */
@Component({
  selector: 'listing-rating-summary-by-topic',
  imports: [Meter, NumberPipe, Rating, TextPipe],
  template: `<p>
      <ds-rating
        [value]="summary().average"
        [label]="
          '{rating} out of 5 stars' | text: { rating: summary().average }
        "
      />
      <span>{{ '{count} reviews' | text: { count: summary().total } }}</span>
    </p>
    <ul>
      @for (topic of topics(); track topic.name) {
        <li>
          <span>{{ topic.name | text }}</span>
          <ds-meter
            [hideText]="true"
            [label]="topic.name | text"
            [value]="topic.average"
            [max]="5"
            [low]="3"
            [high]="4"
            [optimum]="5"
          />
          <span>{{ topic.average | number }}</span>
        </li>
      } @empty {
        <li class="none">
          {{ 'Nobody has written more about it yet' | text }}
        </li>
      }
    </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    p {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
      margin: 0 0 calc(var(--space) * 4);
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
    .none {
      display: block;
    }
  `,
})
export class RatingSummaryByTopic {
  readonly summary = input.required<RatingSummaryOfReviews>();
  readonly topics = input.required<readonly RatingSummaryOfTopic[]>();
}
