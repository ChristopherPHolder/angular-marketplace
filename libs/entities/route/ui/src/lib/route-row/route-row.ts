import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Route } from '@marketplace/entities/route/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RouteLabel } from '../route-label/route-label';
import { RouteTitlePipe } from '../route-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-route-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    RouteLabel,
    RouteTitlePipe,
    TextPipe,
  ],
  templateUrl: './route-row.html',
  styleUrl: './route-row.scss',
})
export class RouteRow {
  readonly route = input.required<Route>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
