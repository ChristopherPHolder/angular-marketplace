import { Component, computed, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { Review, reviewTitle } from '@marketplace/entities/review/model';

/**
 * What tells one of the reviews from the others: the first cell of its row.
 */
@Component({
  selector: 'listing-all-reviews-page-item',
  imports: [Image],
  template: `<ds-image [src]="review().pictures[0]?.src" alt="" />
    <div>
      <strong>{{ title() }}</strong>
      <small>{{ review().authorName }}</small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image,
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    a,
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class AllReviewsPageItem {
  readonly review = input.required<Review>();

  protected readonly title = computed(() => reviewTitle(this.review()));
}
