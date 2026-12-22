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
  SUMMARY_METRICS,
  SummaryStore,
} from '@marketplace/insights/summary/data-access';
import {
  InsightsHomePageFigure,
  InsightsHomePageFigures,
} from '../insights-home-page-figures/insights-home-page-figures';
import { InsightsHomePageMainSection } from '../insights-home-page-main-section/insights-home-page-main-section';

/** How your shop did, and what changed most. */
@Component({
  selector: 'insights-insights-home-page',
  imports: [
    DateRangePicker,
    ErrorMessage,
    InsightsHomePageFigures,
    InsightsHomePageMainSection,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './insights-home-page.html',
})
export class InsightsHomePage {
  private readonly store = inject(SummaryStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = SUMMARY_METRICS.map(({ name, label, unit }) => ({
    name,
    label,
    format: metricFormat(unit, this.currency),
    report: this.store.report(name, this.range),
  }));

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(SUMMARY_METRICS[0].name);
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
  protected readonly figures = computed((): readonly InsightsHomePageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'How your shop is doing',
      description: 'How your shop did, and what changed most.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
