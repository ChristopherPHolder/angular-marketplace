import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  FORECASTS_METRICS,
  ForecastsStore,
} from '@marketplace/insights/forecasts/data-access';
import {
  DemandChartOptions,
  readDemandChartOptions,
} from '../demand-chart-options';

/** What people are expected to look for, and how much of it there will be. */
@Component({
  selector: 'insights-demand-chart-widget',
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
export class DemandChartWidget {
  private readonly widget = injectWidget<DemandChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ForecastsStore);
  protected readonly options = readDemandChartOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = FORECASTS_METRICS;
}
