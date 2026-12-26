import { Component, inject } from '@angular/core';
import {
  HEALTH_METRICS,
  HealthStore,
} from '@marketplace/analytics/health/data-access';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  LiveActivityOptions,
  readLiveActivityOptions,
} from '../live-activity-options';

/** Visitors day by day. */
@Component({
  selector: 'analytics-live-activity-widget',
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
export class LiveActivityWidget {
  private readonly widget = injectWidget<LiveActivityOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HealthStore);
  protected readonly options = readLiveActivityOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = HEALTH_METRICS;
}
