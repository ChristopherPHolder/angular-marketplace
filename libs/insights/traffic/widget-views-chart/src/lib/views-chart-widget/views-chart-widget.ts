import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TRAFFIC_METRICS,
  TrafficStore,
} from '@marketplace/insights/traffic/data-access';
import {
  ViewsChartOptions,
  readViewsChartOptions,
} from '../views-chart-options';

/** How many people looked, and for how long. */
@Component({
  selector: 'insights-views-chart-widget',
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
export class ViewsChartWidget {
  private readonly widget = injectWidget<ViewsChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TrafficStore);
  protected readonly options = readViewsChartOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = TRAFFIC_METRICS;
}
