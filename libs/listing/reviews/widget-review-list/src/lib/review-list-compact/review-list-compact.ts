import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Review } from '@marketplace/entities/review/model';
import { ReviewRow } from '@marketplace/entities/review/ui';
import { ReviewListOptions } from '../review-list-options';

/** Many in little space. */
@Component({
  selector: 'listing-review-list-compact',
  imports: [ReviewRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of reviews(); track item.id) {
      <li><entity-review-row [review]="item" /></li>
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
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class ReviewListCompact {
  readonly options = input.required<ReviewListOptions>();
  readonly reviews = input.required<readonly Review[]>();
}
