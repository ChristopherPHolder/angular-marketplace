import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTile } from '@marketplace/entities/category/ui';
import { CategoryGridOptions } from '../category-grid-options';

/** Tiles of the same size. */
@Component({
  selector: 'discovery-category-grid-equal',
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
      grid-template-columns: repeat(var(--columns, 2), minmax(0, 1fr));
    }
    @container (width >= 36rem) {
      .items {
        --columns: 3;
      }
      .items:has(> :last-child:nth-child(3n + 1)) {
        --columns: 4;
      }
    }
    @container (width >= 60rem) {
      .items {
        --columns: 4;
      }
      .items:has(> :last-child:nth-child(4n + 1)),
      .items:has(> :last-child:nth-child(5n)) {
        --columns: 5;
      }
      .items:has(> :last-child:nth-child(6n)) {
        --columns: 6;
      }
    }
  `,
})
export class CategoryGridEqual {
  readonly options = input.required<CategoryGridOptions>();
  readonly categories = input.required<readonly Category[]>();
}
