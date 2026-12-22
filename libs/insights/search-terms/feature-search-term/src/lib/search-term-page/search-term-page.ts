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
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricHighlight,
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
    CardGrid,
    ListingMinimalCard,
    LoadFailure,
    LoadingState,
    MetricHighlight,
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
}
