import { Component, inject } from '@angular/core';
import { KindRow, KindTile } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { COLLECTION_KIND } from '@marketplace/entities/collection/model';
import {
  CollectionGridOptions,
  readCollectionGridOptions,
} from '../collection-grid-options';

/** Collections at a glance, the ones most people follow first. */
@Component({
  selector: 'discovery-collection-grid-widget',
  imports: [
    Arrangement,
    Each,
    KindRow,
    KindTile,
    Link,
    MarketLink,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './collection-grid-widget.html',
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 var(--text-section) / 1.15 var(--font-heading);
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class CollectionGridWidget {
  protected readonly collectionKind = COLLECTION_KIND;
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
