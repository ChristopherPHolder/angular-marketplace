import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';

import { MetricTitlePipe } from '../metric-title-pipe';

/** All numbers as one table for paper, with sums below. */
@Component({
  selector: 'entity-metric-list-sheet',
  imports: [DatePipe, MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-list-sheet.html',
  styleUrl: './metric-list-sheet.scss',
})
export class MetricListSheet {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.metrics();
    return {
      value: all.reduce((total, one) => total + (one.value ?? 0), 0),
      before: all.reduce((total, one) => total + (one.before ?? 0), 0),
      target: all.reduce((total, one) => total + (one.target ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly METRIC_GROUP_OPTIONS = METRIC_GROUP_OPTIONS;
  protected readonly METRIC_UNIT_OPTIONS = METRIC_UNIT_OPTIONS;
  protected readonly METRIC_PERIOD_OPTIONS = METRIC_PERIOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
