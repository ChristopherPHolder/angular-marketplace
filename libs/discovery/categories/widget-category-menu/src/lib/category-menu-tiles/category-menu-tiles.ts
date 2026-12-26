import { Component, input } from '@angular/core';
import { KindTile } from '@marketplace/core/kinds/ui';
import { CATEGORY_KIND } from '@marketplace/entities/category/model';
import { CategoryMenuGroup } from '../category-menu-group';

/** A picture for each, for markets people look around in. */
@Component({
  selector: 'discovery-category-menu-tiles',
  imports: [KindTile],
  template: `<ul>
    @for (group of groups(); track group.category.id) {
      <li>
        <core-kind-tile
          [kind]="categoryKind"
          [one]="group.category"
          [link]="'discovery/categories/category/' + group.category.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(45%, 11rem), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class CategoryMenuTiles {
  protected readonly categoryKind = CATEGORY_KIND;
  readonly groups = input.required<readonly CategoryMenuGroup[]>();
}
