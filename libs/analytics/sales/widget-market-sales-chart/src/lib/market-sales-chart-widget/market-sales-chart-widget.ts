import { Component, inject } from '@angular/core';
import {
  SALES_METRICS,
  SalesStore,
} from '@marketplace/analytics/sales/data-access';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MarketSalesChartOptions,
  readMarketSalesChartOptions,
} from '../market-sales-chart-options';

/** What the market sold, day by day. */
@Component({
  selector: 'analytics-market-sales-chart-widget',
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
export class MarketSalesChartWidget {
  private readonly widget = injectWidget<MarketSalesChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SalesStore);
  protected readonly options = readMarketSalesChartOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = SALES_METRICS;
}
