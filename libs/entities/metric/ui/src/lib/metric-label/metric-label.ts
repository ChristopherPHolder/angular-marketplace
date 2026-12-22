import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Metric } from '@marketplace/entities/metric/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MetricTitlePipe } from '../metric-title-pipe';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-metric-label',
  imports: [Icon, MarketLink, MetricTitlePipe],
  templateUrl: './metric-label.html',
  styleUrl: './metric-label.scss',
})
export class MetricLabel {
  readonly metric = input.required<Metric>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
