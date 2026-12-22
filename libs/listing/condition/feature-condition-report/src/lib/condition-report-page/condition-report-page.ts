import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { ConditionReportPageHeader } from '../condition-report-page-header/condition-report-page-header';
import { ConditionReportPageMainSection } from '../condition-report-page-main-section/condition-report-page-main-section';
import { ConditionReportPageRelatedSection } from '../condition-report-page-related-section/condition-report-page-related-section';
import { ConditionReportPageSkeleton } from '../condition-report-page-skeleton/condition-report-page-skeleton';
import { ConditionReportPageSummary } from '../condition-report-page-summary/condition-report-page-summary';

/** What our inspector saw, tested and measured. */
@Component({
  selector: 'listing-condition-report-page',
  imports: [
    ActionsMenu,
    ConditionReportPageHeader,
    ConditionReportPageMainSection,
    ConditionReportPageRelatedSection,
    ConditionReportPageSkeleton,
    ConditionReportPageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './condition-report-page.html',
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

  protected readonly moments = computed((): readonly Moment[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return [
      { label: 'Ends', at: listing?.endsAt },
      { label: 'Published', at: listing?.publishedAt },
    ];
  });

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
