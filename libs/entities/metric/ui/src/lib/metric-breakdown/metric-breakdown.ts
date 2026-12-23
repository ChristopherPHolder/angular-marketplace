import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';

/** How many numbers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-metric-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './metric-breakdown.html',
  styleUrl: './metric-breakdown.scss',
})
export class MetricBreakdown {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'group' | 'unit' | 'period' | 'goodWhen'>(
    'group',
  );
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'group'
        ? METRIC_GROUP_OPTIONS
        : by === 'unit'
          ? METRIC_UNIT_OPTIONS
          : by === 'period'
            ? METRIC_PERIOD_OPTIONS
            : METRIC_GOOD_WHEN_OPTIONS;
    const all = this.metrics();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.value ?? 0), 0),
      };
    });
  });
}
