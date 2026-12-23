import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';

/** Round covers beside each other, to swipe through. */
@Component({
  selector: 'community-story-strip-circles',
  imports: [Image, MarketLink],
  template: `<ul>
    @for (item of guides(); track item.id) {
      <li>
        <a [coreMarketLink]="'discovery/guides/guide/' + item.id">
          <ds-image ratio="1 / 1" [src]="item.cover?.src" alt="" />
          <span>{{ item.title }}</span>
        </a>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: flex;
      gap: calc(var(--space) * 4);
      overflow-x: auto;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      flex: 0 0 6rem;
    }
    a {
      display: grid;
      gap: calc(var(--space) * 2);
      color: inherit;
      text-align: center;
      text-decoration: none;
    }
    ds-image {
      overflow: hidden;
      border-radius: 50%;
      border: 2px solid var(--color-primary);
    }
    span {
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      font-size: 0.875rem;
    }
  `,
})
export class StoryStripCircles {
  readonly guides = input.required<readonly Guide[]>();
}
