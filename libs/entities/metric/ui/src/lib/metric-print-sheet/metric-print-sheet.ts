import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';

import { MetricTitlePipe } from '../metric-title-pipe';

/** One number on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-metric-print-sheet',
  imports: [DatePipe, MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-print-sheet.html',
  styleUrl: './metric-print-sheet.scss',
})
export class MetricPrintSheet {
  readonly metric = input.required<Metric>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly METRIC_GROUP_OPTIONS = METRIC_GROUP_OPTIONS;
  protected readonly METRIC_UNIT_OPTIONS = METRIC_UNIT_OPTIONS;
  protected readonly METRIC_PERIOD_OPTIONS = METRIC_PERIOD_OPTIONS;
  protected readonly METRIC_GOOD_WHEN_OPTIONS = METRIC_GOOD_WHEN_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
