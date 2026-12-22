import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { ConditionReportPageFacts } from '../condition-report-page-facts/condition-report-page-facts';
import { ConditionReportPageHeading } from '../condition-report-page-heading/condition-report-page-heading';
import { ConditionReportPageMedia } from '../condition-report-page-media/condition-report-page-media';
import { ConditionReportPageRelated } from '../condition-report-page-related/condition-report-page-related';
import { ConditionReportPageSkeleton } from '../condition-report-page-skeleton/condition-report-page-skeleton';
import { ConditionReportPageStory } from '../condition-report-page-story/condition-report-page-story';

/** What our inspector saw, tested and measured. */
@Component({
  selector: 'listing-condition-report-page',
  imports: [
    ActionsMenu,
    ConditionReportPageFacts,
    ConditionReportPageHeading,
    ConditionReportPageMedia,
    ConditionReportPageRelated,
    ConditionReportPageSkeleton,
    ConditionReportPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './condition-report-page.html',
})
export class ConditionReportPage {
  private readonly store = inject(ConditionStore);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? listingTitle(listing) : 'Condition report',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
