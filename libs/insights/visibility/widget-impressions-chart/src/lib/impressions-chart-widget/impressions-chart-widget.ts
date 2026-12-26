import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  VISIBILITY_METRICS,
  VisibilityStore,
} from '@marketplace/insights/visibility/data-access';
import {
  ImpressionsChartOptions,
  readImpressionsChartOptions,
} from '../impressions-chart-options';

/** How often listings were shown to somebody, or how high up they stood. */
@Component({
  selector: 'insights-impressions-chart-widget',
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
export class ImpressionsChartWidget {
  private readonly widget = injectWidget<ImpressionsChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VisibilityStore);
  protected readonly options = readImpressionsChartOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = VISIBILITY_METRICS;
}
