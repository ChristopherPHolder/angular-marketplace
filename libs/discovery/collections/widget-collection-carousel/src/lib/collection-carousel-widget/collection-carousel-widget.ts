import { Component, inject } from '@angular/core';
import { KindCard, KindTile } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { COLLECTION_KIND } from '@marketplace/entities/collection/model';
import { COLLECTION_VIEWS } from '@marketplace/entities/collection/ui';
import {
  CollectionCarouselOptions,
  readCollectionCarouselOptions,
} from '../collection-carousel-options';

/** Things that go together, put together by people. */
@Component({
  selector: 'discovery-collection-carousel-widget',
  imports: [Arrangement, Each, KindCard, KindTile, TextPipe, WidgetFrame],
  templateUrl: './collection-carousel-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class CollectionCarouselWidget {
  protected readonly collectionViews = COLLECTION_VIEWS;
  protected readonly collectionKind = COLLECTION_KIND;
  private readonly widget = injectWidget<CollectionCarouselOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CollectionsStore);
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readCollectionCarouselOptions(
    this.widget.options,
  );
  protected readonly collections = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
