import { Component, input, signal } from '@angular/core';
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

/** Everything about one number beside a list, in groups that fold. */
@Component({
  selector: 'entity-metric-detail-panel',
  imports: [DatePipe, MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-detail-panel.html',
  styleUrl: './metric-detail-panel.scss',
})
export class MetricDetailPanel {
  readonly metric = input.required<Metric>();

  protected readonly copied = signal(false);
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

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.metric().id);
    this.copied.set(true);
  }
}
