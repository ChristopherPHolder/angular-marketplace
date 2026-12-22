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
  ENGAGEMENT_METRICS,
  EngagementStore,
} from '@marketplace/insights/engagement/data-access';
import {
  EngagementPageFigure,
  EngagementPageFigures,
} from '../engagement-page-figures/engagement-page-figures';
import { EngagementPageMainSection } from '../engagement-page-main-section/engagement-page-main-section';

/** Who saves, asks and comes back. */
@Component({
  selector: 'insights-engagement-page',
  imports: [
    DateRangePicker,
    EngagementPageFigures,
    EngagementPageMainSection,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './engagement-page.html',
})
export class EngagementPage {
  private readonly store = inject(EngagementStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = ENGAGEMENT_METRICS.map(
    ({ name, label, unit }) => ({
      name,
      label,
      format: metricFormat(unit, this.currency),
      report: this.store.report(name, this.range),
    }),
  );

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(ENGAGEMENT_METRICS[0].name);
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
  protected readonly figures = computed((): readonly EngagementPageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Engagement',
      description: 'Who saves, asks and comes back.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
