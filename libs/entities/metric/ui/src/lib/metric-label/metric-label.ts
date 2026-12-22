import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Metric, metricTitle } from '@marketplace/entities/metric/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-metric-label',
  imports: [Icon, MarketLink],
  templateUrl: './metric-label.html',
  styleUrl: './metric-label.scss',
})
export class MetricLabel {
  readonly metric = input.required<Metric>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => metricTitle(this.metric()));
}
