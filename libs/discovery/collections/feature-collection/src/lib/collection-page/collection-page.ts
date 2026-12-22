import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { collectionTitle } from '@marketplace/entities/collection/model';
import { CollectionPageHeader } from '../collection-page-header/collection-page-header';
import { CollectionPageMainSection } from '../collection-page-main-section/collection-page-main-section';
import { CollectionPageRelatedSection } from '../collection-page-related-section/collection-page-related-section';
import { CollectionPageSkeleton } from '../collection-page-skeleton/collection-page-skeleton';
import { CollectionPageSummary } from '../collection-page-summary/collection-page-summary';

/** Everything in this collection. */
@Component({
  selector: 'discovery-collection-page',
  imports: [
    ActionsMenu,
    CollectionPageHeader,
    CollectionPageMainSection,
    CollectionPageRelatedSection,
    CollectionPageSkeleton,
    CollectionPageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './collection-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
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

  protected readonly moments = computed((): readonly Moment[] => {
    const collection = this.collection.hasValue()
      ? this.collection.value()
      : undefined;
    return [{ label: 'Updated', at: collection?.updatedAt }];
  });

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
