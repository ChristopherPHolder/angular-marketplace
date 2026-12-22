import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  CardGrid,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  CollectionHighlight,
  CollectionLabel,
  CollectionTitlePipe,
} from '@marketplace/entities/collection/ui';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { CollectionPageFacts } from '../collection-page-facts/collection-page-facts';
import { CollectionPageStory } from '../collection-page-story/collection-page-story';

/** Everything in this collection. */
@Component({
  selector: 'discovery-collection-page',
  imports: [
    ActionsMenu,
    CardGrid,
    CollectionHighlight,
    CollectionLabel,
    CollectionPageFacts,
    CollectionPageStory,
    CollectionTitlePipe,
    ListingMinimalCard,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './collection-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CollectionPage {
  private readonly store = inject(CollectionsStore);

  protected readonly id = injectRouteId();
  protected readonly collection = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  constructor() {
    describePage(() => {
      const collection = this.collection.hasValue()
        ? this.collection.value()
        : undefined;
      return {
        title: collection ? collectionTitle(collection) : 'Collection',
        description: collection?.description,
        image: collection?.cover?.src,
      };
    });
  }
}
