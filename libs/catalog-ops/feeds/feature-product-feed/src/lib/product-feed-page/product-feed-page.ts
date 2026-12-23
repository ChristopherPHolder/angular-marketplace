import { Component, computed, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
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
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  SyncRunCard,
  SyncRunHighlight,
  SyncRunInspector,
  SyncRunLabel,
  SyncRunTitlePipe,
} from '@marketplace/entities/sync-run/ui';
import { ProductFeedPageFacts } from '../product-feed-page-facts/product-feed-page-facts';
import { ProductFeedPageStory } from '../product-feed-page-story/product-feed-page-story';

/** What came in and what was rejected. */
@Component({
  selector: 'catalog-ops-product-feed-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    ProductFeedPageFacts,
    ProductFeedPageStory,
    RecordHeading,
    Slot,
    SyncRunCard,
    SyncRunHighlight,
    SyncRunInspector,
    SyncRunLabel,
    SyncRunTitlePipe,
    TextPipe,
  ],
  templateUrl: './product-feed-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ProductFeedPage {
  private readonly store = inject(FeedsStore);

  protected readonly id = injectRouteId();
  protected readonly syncRun = this.store.syncRun(this.id);
  private readonly around = this.store.syncRuns(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const syncRun = this.syncRun.hasValue() ? this.syncRun.value() : undefined;
    return [
      { label: 'Started', at: syncRun?.startedAt },
      { label: 'Finished', at: syncRun?.finishedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const syncRun = this.syncRun.hasValue()
        ? this.syncRun.value()
        : undefined;
      return {
        title: syncRun ? syncRunTitle(syncRun) : 'Product feed',
        description: syncRun?.problem,
        isPrivate: true,
      };
    });
  }
}
