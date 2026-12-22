import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Category } from '@marketplace/entities/category/model';
import { CategorySummary } from '@marketplace/entities/category/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'discovery-category-page-summary',
  imports: [Card, CategorySummary, MarketLink, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-category-summary [category]="category()" />
    <ul>
      <li>
        @if (category().parentId) {
          <a
            [coreMarketLink]="
              'discovery/categories/category/' + category().parentId
            "
            >{{ category().parentName }}</a
          >
        }
      </li>
    </ul>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 4) 0 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class CategoryPageSummary {
  readonly category = input.required<Category>();
}
