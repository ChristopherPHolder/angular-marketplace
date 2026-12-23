import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  CollectionHighlight,
  CollectionInspector,
  CollectionLabel,
  CollectionTile,
  CollectionTitlePipe,
} from '@marketplace/entities/collection/ui';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import { LookbookPageFacts } from '../lookbook-page-facts/lookbook-page-facts';
import { LookbookPageStory } from '../lookbook-page-story/lookbook-page-story';

/** The pictures in order, with what can be bought from each. */
@Component({
  selector: 'merchandising-lookbook-page',
  imports: [
    ActionsMenu,
    Arrangement,
    CollectionHighlight,
    CollectionInspector,
    CollectionLabel,
    CollectionTile,
    CollectionTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    LookbookPageFacts,
    LookbookPageStory,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './lookbook-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class LookbookPage {
  private readonly store = inject(VisualStore);

  protected readonly id = injectRouteId();
  protected readonly collection = this.store.collection(this.id);
  private readonly around = this.store.collections(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const collection = this.collection.hasValue()
        ? this.collection.value()
        : undefined;
      return {
        title: collection ? collectionTitle(collection) : 'Lookbook',
        description: collection?.description,
        isPrivate: true,
      };
    });
  }
}
