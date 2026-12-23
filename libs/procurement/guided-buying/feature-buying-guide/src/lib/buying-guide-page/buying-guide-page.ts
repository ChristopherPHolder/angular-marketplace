import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Catalog, catalogTitle } from '@marketplace/entities/catalog/model';
import {
  CatalogHighlight,
  CatalogInspector,
  CatalogLabel,
  CatalogTitlePipe,
} from '@marketplace/entities/catalog/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';
import { BuyingGuidePageFacts } from '../buying-guide-page-facts/buying-guide-page-facts';
import { BuyingGuidePageStory } from '../buying-guide-page-story/buying-guide-page-story';

/** What to choose, what it costs, and when to ask procurement. */
@Component({
  selector: 'procurement-buying-guide-page',
  imports: [
    ActionsMenu,
    Alert,
    BuyingGuidePageFacts,
    BuyingGuidePageStory,
    CatalogHighlight,
    CatalogInspector,
    CatalogLabel,
    CatalogTitlePipe,
    ListingCollection,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './buying-guide-page.html',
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
export class BuyingGuidePage {
  private readonly store = inject(GuidedBuyingStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly catalog = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const catalog = this.catalog.hasValue() ? this.catalog.value() : undefined;
    return [
      { label: 'Valid until', at: catalog?.validUntil },
      { label: 'Updated', at: catalog?.updatedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const catalog = this.catalog.hasValue()
        ? this.catalog.value()
        : undefined;
      return {
        title: catalog ? catalogTitle(catalog) : 'Buying guide',
        description: catalog?.summary,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Catalog>): Promise<void> {
    const catalog = this.catalog.value();
    if (!catalog) return;
    await this.saving.run(async () =>
      this.catalog.set(await this.store.change(catalog.id, changes)),
    );
  }
}
