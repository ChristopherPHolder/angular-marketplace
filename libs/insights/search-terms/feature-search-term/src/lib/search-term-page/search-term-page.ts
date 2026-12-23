import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { Metric, metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricHighlight,
  MetricInspector,
  MetricTitlePipe,
} from '@marketplace/entities/metric/ui';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import { SearchTermPageFacts } from '../search-term-page-facts/search-term-page-facts';
import { SearchTermPageStory } from '../search-term-page-story/search-term-page-story';

/** How you do for this one. */
@Component({
  selector: 'insights-search-term-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    MetricHighlight,
    MetricInspector,
    MetricTitlePipe,
    PageLayout,
    RecordHeading,
    SearchTermPageFacts,
    SearchTermPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './search-term-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SearchTermPage {
  private readonly store = inject(SearchTermsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('insights.search-terms.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly metric = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  constructor() {
    describePage(() => {
      const metric = this.metric.hasValue() ? this.metric.value() : undefined;
      return {
        title: metric ? metricTitle(metric) : 'Search term',
        description: metric?.explanation,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Metric>): Promise<void> {
    const metric = this.metric.value();
    if (!metric) return;
    await this.saving.run(async () =>
      this.metric.set(await this.store.change(metric.id, changes)),
    );
  }
}
