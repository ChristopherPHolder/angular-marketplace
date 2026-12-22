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
  VISIBILITY_METRICS,
  VisibilityStore,
} from '@marketplace/insights/visibility/data-access';
import {
  VisibilityPageFigure,
  VisibilityPageFigures,
} from '../visibility-page-figures/visibility-page-figures';
import { VisibilityPageMainSection } from '../visibility-page-main-section/visibility-page-main-section';
import { VisibilityPageRelatedSection } from '../visibility-page-related-section/visibility-page-related-section';

/** How often your listings turn up, and where. */
@Component({
  selector: 'insights-visibility-page',
  imports: [
    DateRangePicker,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
    VisibilityPageFigures,
    VisibilityPageMainSection,
    VisibilityPageRelatedSection,
  ],
  templateUrl: './visibility-page.html',
})
export class VisibilityPage {
  private readonly store = inject(VisibilityStore);
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(
    rangeOf('last-30-days', toDay(new Date())),
  );
  private readonly reports = VISIBILITY_METRICS.map(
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
  protected readonly chosen = signal<string>(VISIBILITY_METRICS[0].name);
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
  protected readonly figures = computed((): readonly VisibilityPageFigure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Visibility',
      description: 'How often your listings turn up, and where.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }
}
