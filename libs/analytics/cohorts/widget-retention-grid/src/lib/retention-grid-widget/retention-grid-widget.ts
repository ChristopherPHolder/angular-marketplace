import { Component, inject } from '@angular/core';
import {
  COHORTS_METRICS,
  CohortsStore,
} from '@marketplace/analytics/cohorts/data-access';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  RetentionGridOptions,
  readRetentionGridOptions,
} from '../retention-grid-options';

/** How many come back, day by day. */
@Component({
  selector: 'analytics-retention-grid-widget',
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
export class RetentionGridWidget {
  private readonly widget = injectWidget<RetentionGridOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CohortsStore);
  protected readonly options = readRetentionGridOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = COHORTS_METRICS;
}
