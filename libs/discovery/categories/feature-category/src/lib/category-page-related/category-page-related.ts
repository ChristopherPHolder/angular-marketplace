import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTile } from '@marketplace/entities/category/ui';

/** A few other categories. Not there when this is the only one. */
@Component({
  selector: 'discovery-category-page-related',
  imports: [CategoryTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More categories' | text }}</h2>
    <ul>
      @for (category of items(); track category.id) {
        <li>
          <entity-category-tile
            [category]="category"
            [link]="'discovery/categories/category/' + category.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    @container (width >= 48rem) {
      ul {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  `,
})
export class CategoryPageRelated {
  readonly items = input.required<readonly Category[]>();
}
