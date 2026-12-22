import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { metricTitle } from '@marketplace/entities/metric/model';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import { SearchTermPageFacts } from '../search-term-page-facts/search-term-page-facts';
import { SearchTermPageHeading } from '../search-term-page-heading/search-term-page-heading';
import { SearchTermPageRelated } from '../search-term-page-related/search-term-page-related';
import { SearchTermPageSkeleton } from '../search-term-page-skeleton/search-term-page-skeleton';
import { SearchTermPageStory } from '../search-term-page-story/search-term-page-story';

/** How you do for this one. */
@Component({
  selector: 'insights-search-term-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    PageLayout,
    SearchTermPageFacts,
    SearchTermPageHeading,
    SearchTermPageRelated,
    SearchTermPageSkeleton,
    SearchTermPageStory,
    Slot,
  ],
  templateUrl: './search-term-page.html',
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
