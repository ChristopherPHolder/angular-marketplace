import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  REVENUE_METRICS,
  RevenueStore,
} from '@marketplace/insights/revenue/data-access';
import {
  RevenueChartOptions,
  readRevenueChartOptions,
} from '../revenue-chart-options';

/** What came in, day by day. */
@Component({
  selector: 'insights-revenue-chart-widget',
  imports: [NumberChart],
  template: `
    <core-number-chart
      [report]="report"
      [metrics]="metrics"
      [name]="options.metric"
      [heading]="label ? '' : options.title"
    />
  `,
})
export class RevenueChartWidget {
  private readonly widget = injectWidget<RevenueChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RevenueStore);
  protected readonly options = readRevenueChartOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = REVENUE_METRICS;
}
