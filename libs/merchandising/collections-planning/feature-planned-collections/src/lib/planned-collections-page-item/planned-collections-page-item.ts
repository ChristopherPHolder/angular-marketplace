import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionTitlePipe } from '@marketplace/entities/collection/ui';

/** Tells one of the collections from the others, and what it says. */
@Component({
  selector: 'merchandising-planned-collections-page-item',
  imports: [CollectionTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="collection().cover?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'merchandising/collections-planning/planned-collection/' +
          collection().id
        "
        >{{ collection() | collectionTitle }}</a
      >
      @if (collection().description; as description) {
        <p>{{ description }}</p>
      }
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class PlannedCollectionsPageItem {
  readonly collection = input.required<Collection>();
}
