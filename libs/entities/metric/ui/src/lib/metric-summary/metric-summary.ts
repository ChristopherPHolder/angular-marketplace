import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
  metricOption,
} from '@marketplace/entities/metric/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-metric-summary',
  imports: [Badge, DatePipe, NumberPipe, TextPipe],
  templateUrl: './metric-summary.html',
  styleUrl: './metric-summary.scss',
})
export class MetricSummary {
  readonly metric = input.required<Metric>();

  protected readonly groupOption = computed(() =>
    metricOption(METRIC_GROUP_OPTIONS, this.metric().group),
  );
  protected readonly unitOption = computed(() =>
    metricOption(METRIC_UNIT_OPTIONS, this.metric().unit),
  );
  protected readonly periodOption = computed(() =>
    metricOption(METRIC_PERIOD_OPTIONS, this.metric().period),
  );
  protected readonly goodWhenOption = computed(() =>
    metricOption(METRIC_GOOD_WHEN_OPTIONS, this.metric().goodWhen),
  );
}
