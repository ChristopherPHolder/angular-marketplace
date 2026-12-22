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
  BENCHMARKS_METRICS,
  BenchmarksStore,
} from '@marketplace/insights/benchmarks/data-access';
import {
  CompareWithSimilarSellersPageFigure,
  CompareWithSimilarSellersPageFigures,
} from '../compare-with-similar-sellers-page-figures/compare-with-similar-sellers-page-figures';
import { CompareWithSimilarSellersPageMainSection } from '../compare-with-similar-sellers-page-main-section/compare-with-similar-sellers-page-main-section';

/** You and thirty shops like yours. */
@Component({
  selector: 'insights-compare-with-similar-sellers-page',
  imports: [
    CompareWithSimilarSellersPageFigures,
    CompareWithSimilarSellersPageMainSection,
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './compare-with-similar-sellers-page.html',
})
export class CompareWithSimilarSellersPage {
  private readonly store = inject(BenchmarksStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = BENCHMARKS_METRICS.map(
    ({ name, label, unit }) => ({
      name,
      label,
      format: metricFormat(unit, this.currency),
      report: this.store.report(name, this.range),
    }),
  );

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(BENCHMARKS_METRICS[0].name);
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
    (): readonly CompareWithSimilarSellersPageFigure[] =>
      this.reports.map(({ name, label, format, report }) => ({
        name,
        label,
        format,
        report: report.hasValue() ? report.value() : undefined,
      })),
  );

  constructor() {
    describePage(() => ({
      title: 'Compare with similar sellers',
      description: 'You and thirty shops like yours.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
