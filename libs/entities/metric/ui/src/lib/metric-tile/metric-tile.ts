import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Metric } from '@marketplace/entities/metric/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MetricTitlePipe } from '../metric-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-metric-tile',
  imports: [CardLink, Icon, MarketLink, MetricTitlePipe, NumberPipe],
  templateUrl: './metric-tile.html',
  styleUrl: './metric-tile.scss',
})
export class MetricTile {
  readonly metric = input.required<Metric>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
