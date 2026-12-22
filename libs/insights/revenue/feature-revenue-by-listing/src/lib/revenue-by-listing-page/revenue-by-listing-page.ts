import { Component, computed, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DateRangePicker } from '@marketplace/core/reporting/ui';
import {
  DateRange,
  metricFormat,
  rangeOf,
  toDay,
} from '@marketplace/core/reporting/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import {
  REVENUE_METRICS,
  RevenueStore,
} from '@marketplace/insights/revenue/data-access';
import {
  RevenueByListingPageFigure,
  RevenueByListingPageFigures,
} from '../revenue-by-listing-page-figures/revenue-by-listing-page-figures';
import { RevenueByListingPageMainSection } from '../revenue-by-listing-page-main-section/revenue-by-listing-page-main-section';
import { RevenueByListingPageRelatedSection } from '../revenue-by-listing-page-related-section/revenue-by-listing-page-related-section';

/** Which listings carry your shop. */
@Component({
  selector: 'insights-revenue-by-listing-page',
  imports: [
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    RevenueByListingPageFigures,
    RevenueByListingPageMainSection,
    RevenueByListingPageRelatedSection,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './revenue-by-listing-page.html',
})
export class RevenueByListingPage {
  private readonly store = inject(RevenueStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = REVENUE_METRICS.map(({ name, label, unit }) => ({
    name,
    label,
    format: metricFormat(unit, this.currency),
    report: this.store.report(name, this.range),
  }));
  protected readonly parts = this.store.parts(this.range);
  protected readonly firstFormat = this.reports[0].format;

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(REVENUE_METRICS[0].name);
  protected readonly chosenOne = computed(
    () =>
      this.reports.find(({ name }) => name === this.chosen()) ??
      this.reports[0],
  );
  protected readonly report = computed(() => {
    const { report } = this.chosenOne();
    return report.hasValue() ? report.value() : undefined;
  });
  protected readonly failed = computed(() =>
    Boolean(this.chosenOne().report.error()),
  );
  protected readonly figures = computed(
    (): readonly RevenueByListingPageFigure[] =>
      this.reports.map(({ name, label, format, report }) => ({
        name,
        label,
        format,
        report: report.hasValue() ? report.value() : undefined,
      })),
  );

  constructor() {
    describePage(() => ({
      title: 'Revenue by listing',
      description: 'Which listings carry your shop.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
