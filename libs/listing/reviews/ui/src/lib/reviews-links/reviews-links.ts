import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';

const PAGES = [
  {
    path: 'listing/reviews',
    label: 'All reviews',
    hint: 'From people who really bought it.',
  },
  {
    path: 'listing/reviews/write-a-review',
    label: 'Write a review',
    hint: 'Tell others what you would have liked to know.',
  },
] as const;

/** The other pages about reviews, for the side of a page. */
@Component({
  selector: 'listing-reviews-links',
  imports: [MarketLink, TextPipe],
  template: `<nav [attr.aria-label]="'More about this' | text">
    <ul>
      @for (page of pages(); track page.path) {
        <li>
          <a [coreMarketLink]="page.path">{{ page.label | text }}</a>
          <span>{{ page.hint | text }}</span>
        </li>
      }
    </ul>
  </nav>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      gap: var(--space);
    }
    a {
      color: var(--color-text);
      font-weight: 600;
    }
    span {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class ReviewsLinks {
  /** The page this is on, which needs no link to itself. */
  readonly current = input('');

  protected readonly pages = computed(() =>
    PAGES.filter(({ path }) => path !== this.current()),
  );
}
