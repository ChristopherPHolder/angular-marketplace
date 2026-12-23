import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';

/** Tells one of the categories from the others, and what it says. */
@Component({
  selector: 'merchandising-curated-categories-page-item',
  imports: [CategoryTitlePipe, Image, Link, MarketLink],
  template: `<ds-image [src]="category().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'merchandising/category-curation/curated-category/' + category().id
        "
        >{{ category() | categoryTitle }}</a
      >
      <small>
        @if (category().parentId) {
          <a
            dsLink
            [coreMarketLink]="
              'discovery/categories/category/' + category().parentId
            "
            >{{ category().parentName }}</a
          >
        }
        <span>{{ category().marketName }}</span>
      </small>
      @if (category().description; as description) {
        <p>{{ description }}</p>
      }
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class CuratedCategoriesPageItem {
  readonly category = input.required<Category>();
}
