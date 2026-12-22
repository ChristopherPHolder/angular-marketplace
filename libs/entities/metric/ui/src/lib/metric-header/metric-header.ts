import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  Metric,
  metricOption,
} from '@marketplace/entities/metric/model';

import { MetricHighlight } from '../metric-highlight/metric-highlight';
import { MetricTitlePipe } from '../metric-title-pipe';

/** The top of a page about one number. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-metric-header',
  imports: [
    Badge,
    Icon,
    MetricHighlight,
    MetricTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './metric-header.html',
  styleUrl: './metric-header.scss',
})
export class MetricHeader {
  readonly metric = input.required<Metric>();

  protected readonly groupOption = computed(() =>
    metricOption(METRIC_GROUP_OPTIONS, this.metric().group),
  );
  protected readonly periodOption = computed(() =>
    metricOption(METRIC_PERIOD_OPTIONS, this.metric().period),
  );
}
