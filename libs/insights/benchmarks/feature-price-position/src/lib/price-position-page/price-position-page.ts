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
  PricePositionPageFigure,
  PricePositionPageFigures,
} from '../price-position-page-figures/price-position-page-figures';
import { PricePositionPageMainSection } from '../price-position-page-main-section/price-position-page-main-section';

/** Whether you are cheap, fair or dear. */
@Component({
  selector: 'insights-price-position-page',
  imports: [
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    PricePositionPageFigures,
    PricePositionPageMainSection,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './price-position-page.html',
})
export class PricePositionPage {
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
    (): readonly PricePositionPageFigure[] =>
      this.reports.map(({ name, label, format, report }) => ({
        name,
        label,
        format,
        report: report.hasValue() ? report.value() : undefined,
      })),
  );

  constructor() {
    describePage(() => ({
      title: 'Price position',
      description: 'Whether you are cheap, fair or dear.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
