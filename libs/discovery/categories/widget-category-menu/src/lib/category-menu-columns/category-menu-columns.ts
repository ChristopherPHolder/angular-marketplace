import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';
import { CategoryMenuGroup } from '../category-menu-group';

/** Every category with what belongs to it, all at once. */
@Component({
  selector: 'discovery-category-menu-columns',
  imports: [CategoryTitlePipe, Link, MarketLink, NumberPipe],
  template: `<div class="columns">
    @for (group of groups(); track group.category.id) {
      <section>
        <h3>
          <a
            dsLink
            look="quiet"
            [coreMarketLink]="
              'discovery/categories/category/' + group.category.id
            "
            >{{ group.category | categoryTitle }}</a
          >
        </h3>
        <ul>
          @for (child of group.children; track child.id) {
            <li>
              <a
                dsLink
                look="quiet"
                [coreMarketLink]="'discovery/categories/category/' + child.id"
                >{{ child | categoryTitle }}
                <small>{{ child.listings | number }}</small></a
              >
            </li>
          }
        </ul>
      </section>
    }
  </div>`,
  styles: `
    .columns {
      columns: 13rem;
      column-gap: calc(var(--space) * 8);
    }
    section {
      break-inside: avoid;
      margin-block-end: calc(var(--space) * 6);
    }
    h3 {
      margin: 0 0 var(--space);
      font: 600 1rem / 1.4 var(--font-heading);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li a {
      display: block;
      padding-block: calc(var(--space) * 1.5);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class CategoryMenuColumns {
  readonly groups = input.required<readonly CategoryMenuGroup[]>();
}
