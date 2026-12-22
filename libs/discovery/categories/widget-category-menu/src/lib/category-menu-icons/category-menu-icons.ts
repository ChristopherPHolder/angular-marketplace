import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';
import { CategoryMenuGroup } from '../category-menu-group';

/** Round pictures in a line, to swipe through with a thumb. */
@Component({
  selector: 'discovery-category-menu-icons',
  imports: [CategoryTitlePipe, Image, MarketLink],
  template: `<ul>
    @for (group of groups(); track group.category.id) {
      <li>
        <a
          [coreMarketLink]="
            'discovery/categories/category/' + group.category.id
          "
          ><ds-image ratio="1" [src]="group.category.picture?.src" alt="" />
          <span>{{ group.category | categoryTitle }}</span></a
        >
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
      display: flex;
      gap: calc(var(--space) * 4);
      overflow-x: auto;
      scroll-snap-type: x proximity;
    }
    li {
      flex: 0 0 5.5rem;
      scroll-snap-align: start;
    }
    a {
      display: grid;
      gap: calc(var(--space) * 2);
      color: inherit;
      font-size: 0.875rem;
      text-align: center;
      text-decoration: none;
    }
    ds-image {
      overflow: hidden;
      border-radius: 50%;
    }
    @media (hover: hover) {
      a:hover span {
        text-decoration: underline;
      }
    }
  `,
})
export class CategoryMenuIcons {
  readonly groups = input.required<readonly CategoryMenuGroup[]>();
}
