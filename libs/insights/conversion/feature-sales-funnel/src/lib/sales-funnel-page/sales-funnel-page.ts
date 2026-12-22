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
  CONVERSION_METRICS,
  ConversionStore,
} from '@marketplace/insights/conversion/data-access';
import {
  SalesFunnelPageFigure,
  SalesFunnelPageFigures,
} from '../sales-funnel-page-figures/sales-funnel-page-figures';
import { SalesFunnelPageMainSection } from '../sales-funnel-page-main-section/sales-funnel-page-main-section';
import { SalesFunnelPageRelatedSection } from '../sales-funnel-page-related-section/sales-funnel-page-related-section';

/** From the first look to the paid order. */
@Component({
  selector: 'insights-sales-funnel-page',
  imports: [
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    SalesFunnelPageFigures,
    SalesFunnelPageMainSection,
    SalesFunnelPageRelatedSection,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './sales-funnel-page.html',
})
export class SalesFunnelPage {
  private readonly store = inject(ConversionStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = CONVERSION_METRICS.map(
    ({ name, label, unit }) => ({
      name,
      label,
      format: metricFormat(unit, this.currency),
      report: this.store.report(name, this.range),
    }),
  );
  protected readonly parts = this.store.parts(this.range);
  protected readonly firstFormat = this.reports[0].format;

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(CONVERSION_METRICS[0].name);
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
  protected readonly figures = computed((): readonly SalesFunnelPageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Sales funnel',
      description: 'From the first look to the paid order.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
