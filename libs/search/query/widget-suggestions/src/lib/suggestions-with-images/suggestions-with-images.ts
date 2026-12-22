import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTile } from '@marketplace/entities/category/ui';

/** With pictures, for people who recognise faster than they read. */
@Component({
  selector: 'search-suggestions-with-images',
  imports: [CategoryTile, Icon, Link, MarketLink],
  template: `<ul class="pictures">
      @for (category of categories(); track category.id) {
        <li>
          <entity-category-tile
            [category]="category"
            [link]="'discovery/categories/category/' + category.id"
          />
        </li>
      }
    </ul>
    <ul class="words">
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
    </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .pictures {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(45%, 9rem), 1fr));
      gap: calc(var(--space) * 3);
    }
    .words {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 4);
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class SuggestionsWithImages {
  readonly words = input.required<readonly string[]>();
  readonly categories = input.required<readonly Category[]>();
}
