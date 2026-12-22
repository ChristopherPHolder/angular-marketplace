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
  AD_IMPACT_METRICS,
  AdImpactStore,
} from '@marketplace/insights/ad-impact/data-access';
import {
  AdImpactPageFigure,
  AdImpactPageFigures,
} from '../ad-impact-page-figures/ad-impact-page-figures';
import { AdImpactPageMainSection } from '../ad-impact-page-main-section/ad-impact-page-main-section';

/** What your ads brought, and what would have come anyway. */
@Component({
  selector: 'insights-ad-impact-page',
  imports: [
    AdImpactPageFigures,
    AdImpactPageMainSection,
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './ad-impact-page.html',
})
export class AdImpactPage {
  private readonly store = inject(AdImpactStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = AD_IMPACT_METRICS.map(({ name, label, unit }) => ({
    name,
    label,
    format: metricFormat(unit, this.currency),
    report: this.store.report(name, this.range),
  }));

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(AD_IMPACT_METRICS[0].name);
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
  protected readonly figures = computed((): readonly AdImpactPageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Ad impact',
      description: 'What your ads brought, and what would have come anyway.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
