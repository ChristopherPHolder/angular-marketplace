import { Component, computed, inject } from '@angular/core';
import {
  AreaChart,
  FunnelChart,
  HorizontalBarChart,
  LineChart,
} from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  ReportPoint,
  comparedRange,
  grainFor,
  pointsOf,
} from '@marketplace/core/reporting/util';
import { Card } from '@marketplace/design-system/card';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { COMPARISONS, OpenReport } from '../open-report';
import { ReportNumbers } from '../report-numbers/report-numbers';

/** The chosen number: over time, or as its largest parts. */
@Component({
  selector: 'core-report-chart',
  imports: [
    AreaChart,
    Card,
    EmptyState,
    FunnelChart,
    HorizontalBarChart,
    LineChart,
    ReportNumbers,
    TextPipe,
  ],
  templateUrl: './report-chart.html',
  styleUrl: './report-chart.scss',
})
export class ReportChart {
  private readonly texts = inject(Texts);
  protected readonly report = inject(OpenReport);

  /** Parts are drawn of the number they are split by. */
  protected readonly drawnAs = computed(() => {
    const { drawnAs = 'line' } = this.report.description;
    const isOfParts = drawnAs === 'bars' || drawnAs === 'funnel';
    const canSplit = this.report.splitFigure() === this.report.chosen();
    return isOfParts && !canSplit ? 'line' : drawnAs;
  });
  protected readonly slices = computed(() => {
    const parts = this.report.parts;
    return parts.hasValue()
      ? parts.value().toSorted((a, b) => b.value - a.value)
      : [];
  });

  private readonly grain = computed(() => grainFor(this.report.range()));
  protected readonly points = computed((): readonly ReportPoint[] => {
    const { report, isAverage } = this.report.chosen();
    const found = report();
    return found ? pointsOf(found, this.grain(), isAverage) : [];
  });
  protected readonly isEmpty = computed(() =>
    this.points().every(({ value }) => !value),
  );
  protected readonly names = computed(() =>
    this.points().map((point) => this.nameOf(point)),
  );
  protected readonly series = computed(() => {
    const against = this.report.against();
    return [
      {
        name: this.texts.text(against === 'similar' ? 'You' : 'These days'),
        values: this.points().map(({ value }) => value),
      },
      {
        name: this.texts.text(COMPARISONS[against]),
        values: this.points().map(({ before }) => before),
        isBackground: true,
      },
    ];
  });
  protected readonly periods = computed(() => {
    const range = this.report.range();
    const against = this.report.against();
    const before = comparedRange(range, against);
    return {
      days: this.texts.days(range.from, range.to),
      others:
        against === 'similar'
          ? this.texts.text('shops like yours')
          : this.texts.days(before.from, before.to),
    };
  });

  private nameOf({ from, to }: ReportPoint): string {
    if (this.grain() === 'month') {
      return this.texts.day(from, { month: 'short', year: '2-digit' });
    }
    return from === to ? this.texts.day(from) : this.texts.days(from, to);
  }
}
