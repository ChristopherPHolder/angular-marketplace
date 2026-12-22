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
  DropOffPageFigure,
  DropOffPageFigures,
} from '../drop-off-page-figures/drop-off-page-figures';
import { DropOffPageMainSection } from '../drop-off-page-main-section/drop-off-page-main-section';
import { DropOffPageRelatedSection } from '../drop-off-page-related-section/drop-off-page-related-section';

/** Where people stop, and what you can do there. */
@Component({
  selector: 'insights-drop-off-page',
  imports: [
    DateRangePicker,
    DropOffPageFigures,
    DropOffPageMainSection,
    DropOffPageRelatedSection,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './drop-off-page.html',
})
export class DropOffPage {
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
  protected readonly figures = computed((): readonly DropOffPageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Drop-off',
      description: 'Where people stop, and what you can do there.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
