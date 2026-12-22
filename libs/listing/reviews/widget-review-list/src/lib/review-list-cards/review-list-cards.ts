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
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
    }
    li {
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
  `,
})
export class ReviewListCards {
  readonly options = input.required<ReviewListOptions>();
  readonly reviews = input.required<readonly Review[]>();
}
