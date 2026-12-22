import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  Metric,
  metricOption,
} from '@marketplace/entities/metric/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MetricTitlePipe } from '../metric-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-metric-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    MetricTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './metric-row.html',
  styleUrl: './metric-row.scss',
})
export class MetricRow {
  readonly metric = input.required<Metric>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly groupOption = computed(() =>
    metricOption(METRIC_GROUP_OPTIONS, this.metric().group),
  );
  protected readonly periodOption = computed(() =>
    metricOption(METRIC_PERIOD_OPTIONS, this.metric().period),
  );
}
