import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTile } from '@marketplace/entities/category/ui';
import { CategoryGridOptions } from '../category-grid-options';

/** One large, one wide and small ones around them. */
@Component({
  selector: 'discovery-category-grid-bento',
  imports: [CategoryTile, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of categories(); track item.id) {
      <li>
        <entity-category-tile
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
      grid-template-columns: repeat(2, 1fr);
      grid-auto-rows: 10rem;
      gap: calc(var(--space) * 3);
    }
    li:first-child {
      grid-column: span 2;
      grid-row: span 2;
    }
    @container (width >= 40rem) {
      .items {
        grid-template-columns: repeat(4, 1fr);
      }
      li:nth-child(4n) {
        grid-column: span 2;
      }
    }
  `,
})
export class CategoryGridBento {
  readonly options = input.required<CategoryGridOptions>();
  readonly categories = input.required<readonly Category[]>();
}
