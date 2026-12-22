import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  daysIn,
  metricFormat,
  rangeOf,
  toDay,
} from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  AD_IMPACT_METRICS,
  AdImpactStore,
} from '@marketplace/insights/ad-impact/data-access';
import {
  AdContributionOptions,
  readAdContributionOptions,
} from '../ad-contribution-options';
import { AdContributionSkeleton } from '../ad-contribution-skeleton/ad-contribution-skeleton';

/** What came in because of ads, and what they cost. */
@Component({
  selector: 'insights-ad-contribution-widget',
  imports: [
    AdContributionSkeleton,
    ErrorMessage,
    LineChart,
    NumberPipe,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './ad-contribution-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class AdContributionWidget {
  private readonly widget = injectWidget<AdContributionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AdImpactStore);
  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);
  protected readonly options = readAdContributionOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metric =
    AD_IMPACT_METRICS.find(({ name }) => name === this.options.metric) ??
    AD_IMPACT_METRICS[0];
  protected readonly format = computed(() =>
    metricFormat(this.metric.unit, this.market.configuration().currency),
  );
  protected readonly points = computed((): readonly ChartSlice[] => {
    if (!this.report.hasValue()) return [];
    const { range, days } = this.report.value();
    // Days nobody counted are left out, not shown as nothing.
    return daysIn(range).flatMap((day, index) => {
      const value = days[index];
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
      name: this.metric.label,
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
