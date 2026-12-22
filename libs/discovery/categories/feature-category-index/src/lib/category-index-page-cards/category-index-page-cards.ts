import { Component, input } from '@angular/core';
import { Category } from '@marketplace/entities/category/model';
import { CategoryCard } from '@marketplace/entities/category/ui';

/** The categories beside each other, as many as fit. */
@Component({
  selector: 'discovery-category-index-page-cards',
  imports: [CategoryCard],
  template: `<ul>
    @for (category of items(); track category.id) {
      <li>
        <entity-category-card
          [category]="category"
          [link]="'discovery/categories/category/' + category.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class CategoryIndexPageCards {
  readonly items = input.required<readonly Category[]>();
}
