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
  FORECASTS_METRICS,
  ForecastsStore,
} from '@marketplace/insights/forecasts/data-access';
import {
  DemandForecastPageFigure,
  DemandForecastPageFigures,
} from '../demand-forecast-page-figures/demand-forecast-page-figures';
import { DemandForecastPageMainSection } from '../demand-forecast-page-main-section/demand-forecast-page-main-section';
import { DemandForecastPageRelatedSection } from '../demand-forecast-page-related-section/demand-forecast-page-related-section';

/** What people will look for in the coming weeks. */
@Component({
  selector: 'insights-demand-forecast-page',
  imports: [
    DateRangePicker,
    DemandForecastPageFigures,
    DemandForecastPageMainSection,
    DemandForecastPageRelatedSection,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './demand-forecast-page.html',
})
export class DemandForecastPage {
  private readonly store = inject(ForecastsStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = FORECASTS_METRICS.map(({ name, label, unit }) => ({
    name,
    label,
    format: metricFormat(unit, this.currency),
    report: this.store.report(name, this.range),
  }));

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(FORECASTS_METRICS[0].name);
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
    (): readonly DemandForecastPageFigure[] =>
      this.reports.map(({ name, label, format, report }) => ({
        name,
        label,
        format,
        report: report.hasValue() ? report.value() : undefined,
      })),
  );

  constructor() {
    describePage(() => ({
      title: 'Demand forecast',
      description: 'What people will look for in the coming weeks.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
