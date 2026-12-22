import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Metric } from '@marketplace/entities/metric/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MetricHighlight } from '../metric-highlight/metric-highlight';
import { MetricTitlePipe } from '../metric-title-pipe';

/** Number for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-metric-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MetricHighlight,
    MetricTitlePipe,
    TextPipe,
  ],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss',
})
export class MetricCard {
  readonly metric = input.required<Metric>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
