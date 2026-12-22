import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { collectionTitle } from '@marketplace/entities/collection/model';
import { CollectionPageFacts } from '../collection-page-facts/collection-page-facts';
import { CollectionPageHeading } from '../collection-page-heading/collection-page-heading';
import { CollectionPageRelated } from '../collection-page-related/collection-page-related';
import { CollectionPageSkeleton } from '../collection-page-skeleton/collection-page-skeleton';
import { CollectionPageStory } from '../collection-page-story/collection-page-story';

/** Everything in this collection. */
@Component({
  selector: 'discovery-collection-page',
  imports: [
    ActionsMenu,
    CollectionPageFacts,
    CollectionPageHeading,
    CollectionPageRelated,
    CollectionPageSkeleton,
    CollectionPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './collection-page.html',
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
