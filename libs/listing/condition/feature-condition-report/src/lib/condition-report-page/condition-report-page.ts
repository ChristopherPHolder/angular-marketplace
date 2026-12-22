import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { listingTitle } from '@marketplace/entities/listing/model';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { ConditionReportPageActionsMenu } from '../condition-report-page-actions-menu/condition-report-page-actions-menu';
import { ConditionReportPageHeader } from '../condition-report-page-header/condition-report-page-header';
import { ConditionReportPageHistory } from '../condition-report-page-history/condition-report-page-history';
import { ConditionReportPageMainSection } from '../condition-report-page-main-section/condition-report-page-main-section';
import { ConditionReportPageRelatedSection } from '../condition-report-page-related-section/condition-report-page-related-section';
import { ConditionReportPageSkeleton } from '../condition-report-page-skeleton/condition-report-page-skeleton';
import { ConditionReportPageSummary } from '../condition-report-page-summary/condition-report-page-summary';

/** Condition report: What our inspector saw, tested and measured. */
@Component({
  selector: 'listing-condition-report-page',
  imports: [
    ConditionReportPageActionsMenu,
    ConditionReportPageHeader,
    ConditionReportPageHistory,
    ConditionReportPageMainSection,
    ConditionReportPageRelatedSection,
    ConditionReportPageSkeleton,
    ConditionReportPageSummary,
    EmptyState,
    ErrorMessage,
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
  private readonly seo = inject(Seo);

  private readonly params = toSignal(inject(ActivatedRoute).params, {
    requireSync: true,
  });
  /** From the address. */
  protected readonly id = computed((): string => this.params()['id']);

  protected readonly listing = this.store.one(this.id);
  protected readonly isGone = computed(() => {
    const error = this.listing.error();
    return error instanceof ApiError && error.status === 404;
  });
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    (this.around.hasValue() ? (this.around.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.id())
      .slice(0, 4),
  );

  constructor() {
    effect(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      this.seo.describe({
        title: listing ? listingTitle(listing) : 'Condition report',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      });
    });
  }
}
