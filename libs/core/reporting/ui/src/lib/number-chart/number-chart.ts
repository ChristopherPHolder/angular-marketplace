import { Component, ResourceRef, computed, inject, input } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  MetricReport,
  daysIn,
  metricFormat,
} from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

/** One number day by day, with its best and its worst day below. */
@Component({
  selector: 'core-number-chart',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  templateUrl: './number-chart.html',
  styles: `
    :host {
      display: block;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class NumberChart {
  readonly report = input.required<ResourceRef<MetricReport | undefined>>();
  /** What an area counts, the most telling number first. */
  readonly metrics = input.required<
    readonly {
      readonly name: string;
      readonly label: string;
      readonly unit: string;
    }[]
  >();
  /** The one the report is about. */
  readonly name = input.required<string>();
  readonly heading = input('');

  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);
  protected readonly metric = computed(
    () =>
      this.metrics().find(({ name }) => name === this.name()) ??
      this.metrics()[0],
  );
  protected readonly format = computed(() =>
    metricFormat(this.metric().unit, this.market.configuration().currency),
  );
  private readonly found = computed(() => {
    const report = this.report();
    return report.hasValue() ? report.value() : undefined;
  });
  protected readonly isUnknown = computed(() => !!this.found()?.isUnknown);
  private readonly points = computed((): readonly ChartSlice[] => {
    const found = this.found();
    if (!found) return [];
    // Days nobody counted are left out, not shown as nothing.
    return daysIn(found.range).flatMap((day, index) => {
      const value = found.days[index];
      return value === null
        ? []
        : [{ label: this.texts.date(new Date(day)), value }];
    });
  });
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    {
      name: this.metric().label,
      values: this.points().map(({ value }) => value),
    },
  ]);
  protected readonly figures = computed(() => {
    const points = this.points().toSorted(
      (one, other) => one.value - other.value,
    );
    const [lowest] = points;
    const highest = points.at(-1);
    return lowest && highest && lowest.value !== highest.value
      ? [
          { name: 'Lowest', ...lowest },
          { name: 'Highest', ...highest },
        ]
      : [];
  });
}
