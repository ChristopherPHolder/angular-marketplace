import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';

/** Only the words, below each other. */
@Component({
  selector: 'search-suggestions-text',
  imports: [CategoryTitlePipe, Icon, Link, MarketLink],
  template: `<ul>
    @for (word of words(); track word) {
      <li>
        <a
          dsLink
          look="quiet"
          coreMarketLink="search/results/results"
          [marketLinkParams]="{ q: word }"
          ><ds-icon name="search" [size]="16" /> {{ word }}</a
        >
      </li>
    }
    @for (category of categories(); track category.id) {
      <li>
        <a
          dsLink
          look="quiet"
          [coreMarketLink]="'discovery/categories/category/' + category.id"
          >{{ category | categoryTitle }}</a
        >
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 44px;
    }
  `,
})
export class SuggestionsText {
  readonly words = input.required<readonly string[]>();
  readonly categories = input.required<readonly Category[]>();
}
