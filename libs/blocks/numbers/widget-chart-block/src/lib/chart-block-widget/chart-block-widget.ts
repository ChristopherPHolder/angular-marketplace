import { Component, computed, inject } from '@angular/core';
import { BarChart, DonutChart, LineChart } from '@marketplace/core/charts/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CHART_BLOCK } from '../chart-block-options';

/** Numbers the market wants to show, as a picture or with the largest first. */
@Component({
  selector: 'blocks-chart-block-widget',
  imports: [
    BarChart,
    BreakdownTable,
    DonutChart,
    LineChart,
    NumberPipe,
    Stat,
    StatGroup,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './chart-block-widget.html',
  styles: `
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class ChartBlockWidget {
  private readonly widget = injectWidget();
  private readonly market = inject(MarketStore);

  protected readonly label = this.widget.label;
  protected readonly options = CHART_BLOCK.read(this.widget.options);
  protected readonly design = this.widget.design ?? this.options.as;

  protected readonly labels = this.options.rows.map(({ label }) => label);
  protected readonly series = [
    {
      name: this.options.measure,
      values: this.options.rows.map(({ value }) => value),
    },
  ];
  protected readonly ranked = this.options.rows.toSorted(
    (one, other) => other.value - one.value,
  );
  /** The ends of the line in words. None when it is flat. */
  protected readonly ends =
    this.ranked.length && this.ranked[0].value !== this.ranked.at(-1)?.value
      ? [
          { name: 'Lowest', ...this.ranked[this.ranked.length - 1] },
          { name: 'Highest', ...this.ranked[0] },
        ]
      : [];
  protected readonly format = computed(
    (): Intl.NumberFormatOptions =>
      this.options.isMoney
        ? {
            style: 'currency',
            currency: this.market.configuration().currency,
            maximumFractionDigits: 0,
          }
        : { maximumFractionDigits: 1 },
  );
}
