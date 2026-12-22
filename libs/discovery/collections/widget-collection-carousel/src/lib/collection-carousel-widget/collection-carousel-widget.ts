import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { CollectionCarouselCards } from '../collection-carousel-cards/collection-carousel-cards';
import { CollectionCarouselCovers } from '../collection-carousel-covers/collection-carousel-covers';
import {
  CollectionCarouselOptions,
  readCollectionCarouselOptions,
} from '../collection-carousel-options';
import { CollectionCarouselSkeleton } from '../collection-carousel-skeleton/collection-carousel-skeleton';
import { CollectionCarouselStacked } from '../collection-carousel-stacked/collection-carousel-stacked';

/** Things that go together, put together by people. */
@Component({
  selector: 'discovery-collection-carousel-widget',
  imports: [
    CollectionCarouselCards,
    CollectionCarouselCovers,
    CollectionCarouselSkeleton,
    CollectionCarouselStacked,
    EmptyState,
    ErrorMessage,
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
