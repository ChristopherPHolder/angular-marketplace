import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  METRIC_GROUP_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MetricTitlePipe } from '../metric-title-pipe';

/** Numbers in the order of measured, month by month. */
@Component({
  selector: 'entity-metric-timeline',
  imports: [DatePipe, MarketLink, MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-timeline.html',
  styleUrl: './metric-timeline.scss',
})
export class MetricTimeline {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.metrics()
      .filter((one) => one.measuredAt)
      .sort((a, b) => (a.measuredAt ?? '').localeCompare(b.measuredAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Metric[]>();
    for (const one of dated) {
      const month = (one.measuredAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly METRIC_GROUP_OPTIONS = METRIC_GROUP_OPTIONS;
  protected readonly METRIC_UNIT_OPTIONS = METRIC_UNIT_OPTIONS;
}
