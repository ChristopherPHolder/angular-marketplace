import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';

import {
  Metric,
  metricChange,
  metricMood,
} from '@marketplace/entities/metric/model';

/** What people look for in a number. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-metric-highlight',
  imports: [NumberPipe],
  templateUrl: './metric-highlight.html',
  styleUrl: './metric-highlight.scss',
})
export class MetricHighlight {
  readonly metric = input.required<Metric>();

  protected readonly change = computed(() => metricChange(this.metric()));
  protected readonly mood = computed(() => metricMood(this.metric()));
  /** As a share of the highest point, for the bars. */
  protected readonly bars = computed(() => {
    const values = this.metric().points.map(({ value }) => value);
    const highest = Math.max(1, ...values);
    return values.map((value) => (value / highest) * 100);
  });
}
