import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { metricTitle } from '@marketplace/entities/metric/model';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { ListingVisibilityPageHeader } from '../listing-visibility-page-header/listing-visibility-page-header';
import { ListingVisibilityPageMainSection } from '../listing-visibility-page-main-section/listing-visibility-page-main-section';
import { ListingVisibilityPageRelatedSection } from '../listing-visibility-page-related-section/listing-visibility-page-related-section';
import { ListingVisibilityPageSkeleton } from '../listing-visibility-page-skeleton/listing-visibility-page-skeleton';
import { ListingVisibilityPageSummary } from '../listing-visibility-page-summary/listing-visibility-page-summary';

const ACTIONS: readonly MenuAction[] = [
  { name: 'boost.start', label: 'Boost it', icon: 'sparkles' },
];

/** Where this one turns up. */
@Component({
  selector: 'insights-listing-visibility-page',
  imports: [
    ActionsMenu,
    ListingVisibilityPageHeader,
    ListingVisibilityPageMainSection,
    ListingVisibilityPageRelatedSection,
    ListingVisibilityPageSkeleton,
    ListingVisibilityPageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-visibility-page.html',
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
export class ListingVisibilityPage {
  private readonly store = inject(VisibilityStore);

  protected readonly id = injectRouteId();
  protected readonly metric = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );
  protected readonly actions = ACTIONS;
  protected readonly moments = computed((): readonly Moment[] => {
    const metric = this.metric.hasValue() ? this.metric.value() : undefined;
    return [{ label: 'Measured', at: metric?.measuredAt }];
  });

  constructor() {
    describePage(() => {
      const metric = this.metric.hasValue() ? this.metric.value() : undefined;
      return {
        title: metric ? metricTitle(metric) : 'Listing visibility',
        description: metric?.explanation,
        isPrivate: true,
      };
    });
  }
}
