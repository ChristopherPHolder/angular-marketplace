import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryCard } from '@marketplace/entities/category/ui';
import { TrendingNowOptions } from '../trending-now-options';

/** Everything the same size, as many beside each other as fit. */
@Component({
  selector: 'discovery-trending-now-full',
  imports: [CategoryCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of categories(); track item.id) {
      <li>
        <entity-category-card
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
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
    }
  `,
})
export class TrendingNowFull {
  readonly options = input.required<TrendingNowOptions>();
  readonly categories = input.required<readonly Category[]>();
}
