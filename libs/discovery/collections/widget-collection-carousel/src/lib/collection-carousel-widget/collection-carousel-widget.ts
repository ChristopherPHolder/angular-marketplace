import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import {
  CollectionCard,
  CollectionTile,
} from '@marketplace/entities/collection/ui';
import {
  CollectionCarouselOptions,
  readCollectionCarouselOptions,
} from '../collection-carousel-options';

/** Things that go together, put together by people. */
@Component({
  selector: 'discovery-collection-carousel-widget',
  imports: [
    Arrangement,
    CollectionCard,
    CollectionTile,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './collection-carousel-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((collections.hasValue() && !collections.value().items.length))`,
  },
})
export class CollectionCarouselWidget {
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
