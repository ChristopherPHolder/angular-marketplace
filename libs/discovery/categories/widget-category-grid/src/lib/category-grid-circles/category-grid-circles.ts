import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTile } from '@marketplace/entities/category/ui';
import { CategoryGridOptions } from '../category-grid-options';

/** Round pictures with the name below. */
@Component({
  selector: 'discovery-category-grid-circles',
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
      grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
      text-align: center;
    }
  `,
})
export class CategoryGridCircles {
  readonly options = input.required<CategoryGridOptions>();
  readonly categories = input.required<readonly Category[]>();
}
