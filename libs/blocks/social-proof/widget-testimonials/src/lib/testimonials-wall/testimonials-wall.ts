import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';
import { TestimonialsOptions } from '../testimonials-options';

/** Many at once, each as long as somebody wrote it, like notes on a wall. */
@Component({
  selector: 'blocks-testimonials-wall',
  imports: [BlockHeading, MarketLink, NumberPipe, Rating, TextPipe],
  template: `<blocks-block-heading [heading]="options().title" />
    <ul>
      @for (review of reviews(); track review.id) {
        <li>
          <ds-rating
            [value]="review.rating"
            [label]="
              '{stars} of 5 stars' | text: { stars: (review.rating | number) }
            "
          />
          <blockquote>{{ review.text }}</blockquote>
          <p>
            <b>{{ review.authorName }}</b>
            <a [coreMarketLink]="'listing/details/' + review.listingId">{{
              review.listingName
            }}</a>
          </p>
        </li>
      }
    </ul>
    @if (options().least > 1) {
      <p class="chosen">
        {{
          'The newest with {stars} stars or more'
            | text: { stars: options().least }
        }}
      </p>
    }`,
  styles: `
    blocks-block-heading {
      margin-block-end: calc(var(--space) * 5);
      color: var(--color-text);
    }
    ul {
      columns: 17rem 3;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      gap: calc(var(--space) * 3);
      break-inside: avoid;
      margin-block-end: calc(var(--space) * 4);
      padding: calc(var(--space) * 5);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: var(--color-text);
    }
    li:nth-child(4n + 2) {
      background: var(--color-primary);
      color: var(--color-on-primary);
      --color-text: var(--color-on-primary);
      --color-warning: var(--color-on-primary);
    }
    blockquote {
      margin: 0;
      font: 400 1rem / 1.55 var(--font-body);
      overflow-wrap: anywhere;
    }
    li:nth-child(4n + 2) blockquote {
      font: 600 1.375rem / 1.35 var(--font-heading);
    }
    p {
      margin: 0;
      font: 400 0.875rem / 1.4 var(--font-body);
    }
    b {
      display: block;
    }
    a {
      color: inherit;
    }
    a:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 3px;
    }
    .chosen {
      margin: calc(var(--space) * 4) 0 0;
      color: var(--color-text-muted);
      font: 400 0.8125rem var(--font-body);
    }
  `,
})
export class TestimonialsWall {
  readonly options = input.required<TestimonialsOptions>();
  readonly reviews = input.required<readonly Review[]>();
}
