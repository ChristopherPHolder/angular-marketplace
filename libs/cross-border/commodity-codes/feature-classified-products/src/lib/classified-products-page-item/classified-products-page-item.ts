import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Item } from '@marketplace/entities/item/model';
import { ItemTitlePipe } from '@marketplace/entities/item/ui';

/** Tells one of the items from the others. */
@Component({
  selector: 'cross-border-classified-products-page-item',
  imports: [Image, ItemTitlePipe, Link, MarketLink],
  template: `<ds-image [src]="item().pictures[0]?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'cross-border/commodity-codes/classification-record/' + item().id
        "
        >{{ item() | itemTitle }}</a
      >
      <small>
        <a
          dsLink
          [coreMarketLink]="
            'discovery/categories/category/' + item().categoryId
          "
          >{{ item().categoryName }}</a
        >
      </small>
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
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class ClassifiedProductsPageItem {
  readonly item = input.required<Item>();
}
