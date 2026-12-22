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
  TRAFFIC_METRICS,
  TrafficStore,
} from '@marketplace/insights/traffic/data-access';
import {
  TrafficPageFigure,
  TrafficPageFigures,
} from '../traffic-page-figures/traffic-page-figures';
import { TrafficPageMainSection } from '../traffic-page-main-section/traffic-page-main-section';
import { TrafficPageRelatedSection } from '../traffic-page-related-section/traffic-page-related-section';

/** How many people came by, and when. */
@Component({
  selector: 'insights-traffic-page',
  imports: [
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
    TrafficPageFigures,
    TrafficPageMainSection,
    TrafficPageRelatedSection,
  ],
  templateUrl: './traffic-page.html',
})
export class TrafficPage {
  private readonly store = inject(TrafficStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = TRAFFIC_METRICS.map(({ name, label, unit }) => ({
    name,
    label,
    format: metricFormat(unit, this.currency),
    report: this.store.report(name, this.range),
  }));
  protected readonly parts = this.store.parts(this.range);
  protected readonly firstFormat = this.reports[0].format;

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(TRAFFIC_METRICS[0].name);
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
  protected readonly figures = computed((): readonly TrafficPageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Traffic',
      description: 'How many people came by, and when.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
