import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { metricTitle } from '@marketplace/entities/metric/model';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { ListingVisibilityPageFacts } from '../listing-visibility-page-facts/listing-visibility-page-facts';
import { ListingVisibilityPageHeading } from '../listing-visibility-page-heading/listing-visibility-page-heading';
import { ListingVisibilityPageRelated } from '../listing-visibility-page-related/listing-visibility-page-related';
import { ListingVisibilityPageSkeleton } from '../listing-visibility-page-skeleton/listing-visibility-page-skeleton';
import { ListingVisibilityPageStory } from '../listing-visibility-page-story/listing-visibility-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'boost.start', label: 'Boost it', icon: 'sparkles' },
];

/** Where this one turns up. */
@Component({
  selector: 'insights-listing-visibility-page',
  imports: [
    ActionsMenu,
    ListingVisibilityPageFacts,
    ListingVisibilityPageHeading,
    ListingVisibilityPageRelated,
    ListingVisibilityPageSkeleton,
    ListingVisibilityPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './listing-visibility-page.html',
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
