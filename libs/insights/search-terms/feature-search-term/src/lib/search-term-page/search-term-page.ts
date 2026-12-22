import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { metricTitle } from '@marketplace/entities/metric/model';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import { SearchTermPageHeader } from '../search-term-page-header/search-term-page-header';
import { SearchTermPageMainSection } from '../search-term-page-main-section/search-term-page-main-section';
import { SearchTermPageRelatedSection } from '../search-term-page-related-section/search-term-page-related-section';
import { SearchTermPageSkeleton } from '../search-term-page-skeleton/search-term-page-skeleton';
import { SearchTermPageSummary } from '../search-term-page-summary/search-term-page-summary';

/** How you do for this one. */
@Component({
  selector: 'insights-search-term-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    Moments,
    PageLayout,
    SearchTermPageHeader,
    SearchTermPageMainSection,
    SearchTermPageRelatedSection,
    SearchTermPageSkeleton,
    SearchTermPageSummary,
    Slot,
    TextPipe,
  ],
  templateUrl: './search-term-page.html',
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
export class SearchTermPage {
  private readonly store = inject(SearchTermsStore);

  protected readonly id = injectRouteId();
  protected readonly metric = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const metric = this.metric.hasValue() ? this.metric.value() : undefined;
    return [{ label: 'Measured', at: metric?.measuredAt }];
  });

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
