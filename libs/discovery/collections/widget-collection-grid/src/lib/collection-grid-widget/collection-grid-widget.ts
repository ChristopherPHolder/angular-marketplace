import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { CollectionGridCovers } from '../collection-grid-covers/collection-grid-covers';
import { CollectionGridMosaic } from '../collection-grid-mosaic/collection-grid-mosaic';
import {
  CollectionGridOptions,
  readCollectionGridOptions,
} from '../collection-grid-options';
import { CollectionGridRows } from '../collection-grid-rows/collection-grid-rows';
import { CollectionGridSkeleton } from '../collection-grid-skeleton/collection-grid-skeleton';

/** Collections at a glance, the ones most people follow first. */
@Component({
  selector: 'discovery-collection-grid-widget',
  imports: [
    CollectionGridCovers,
    CollectionGridMosaic,
    CollectionGridRows,
    CollectionGridSkeleton,
    EmptyState,
    ErrorMessage,
    Link,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './collection-grid-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((collections.hasValue() && !collections.value().items.length))`,
  },
})
export class CollectionGridWidget {
  private readonly widget = injectWidget<CollectionGridOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CollectionsStore);
  protected readonly design = this.widget.design ?? 'covers';
  protected readonly options = readCollectionGridOptions(this.widget.options);
  protected readonly collections = this.store.list(() => ({
    sort: '-followers',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
