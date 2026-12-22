import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryRow } from '@marketplace/entities/category/ui';
import { TrendingNowOptions } from '../trending-now-options';

/** Many in little space. */
@Component({
  selector: 'discovery-trending-now-compact',
  imports: [CategoryRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of categories(); track item.id) {
      <li>
        <entity-category-row
          [category]="item"
          [link]="'discovery/categories/category/' + item.id"
        />
      </li>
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
export class TrendingNowCompact {
  readonly options = input.required<TrendingNowOptions>();
  readonly categories = input.required<readonly Category[]>();
}
