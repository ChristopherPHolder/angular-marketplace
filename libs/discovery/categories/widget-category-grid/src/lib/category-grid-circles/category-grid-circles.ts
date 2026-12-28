import { Component, input } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Category } from '@marketplace/entities/category/model';
import {
  SharedPicture,
  SharedTitle,
} from '@marketplace/interactions/changing-page';

/** Round pictures with the name below. */
@Component({
  selector: 'discovery-category-grid-circles',
  imports: [
    Image,
    Link,
    MarketLink,
    SharedPicture,
    SharedTitle,
    SpeculativeLink,
  ],
  template: `<ul>
    @for (item of categories(); track item.id) {
      <li>
        <ds-image
          ratio="1"
          [interactionSharedPicture]="'category/' + item.id"
          [src]="item.picture?.src"
          alt=""
        />
        <a
          dsLink
          look="quiet"
          [interactionSharedTitle]="'category/' + item.id"
          [coreMarketLink]="'discovery/categories/category/' + item.id"
          #to="coreMarketLink"
          [speculativeLink]="to.ahead()"
          >{{ item.name }}</a
        >
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: calc(var(--space) * 5) calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      position: relative;
      inline-size: 6.5rem;
      text-align: center;
      overflow-wrap: anywhere;
    }
    ds-image {
      display: block;
      overflow: hidden;
      margin-block-end: calc(var(--space) * 2);
      border-radius: 50%;
    }
    a::after {
      content: '';
      position: absolute;
      inset: 0;
    }
  `,
})
export class CategoryGridCircles {
  readonly categories = input.required<readonly Category[]>();
}
