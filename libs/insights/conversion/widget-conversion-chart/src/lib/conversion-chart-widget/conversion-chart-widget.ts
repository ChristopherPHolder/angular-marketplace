import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  CONVERSION_METRICS,
  ConversionStore,
} from '@marketplace/insights/conversion/data-access';
import {
  ConversionChartOptions,
  readConversionChartOptions,
} from '../conversion-chart-options';

/** How many of those who look also buy. */
@Component({
  selector: 'insights-conversion-chart-widget',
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
export class ConversionChartWidget {
  private readonly widget = injectWidget<ConversionChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConversionStore);
  protected readonly options = readConversionChartOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = CONVERSION_METRICS;
}
