import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Route } from '@marketplace/entities/route/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RouteHighlight } from '../route-highlight/route-highlight';
import { RouteLabel } from '../route-label/route-label';
import { RouteTitlePipe } from '../route-title-pipe';

/** Round for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-route-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RouteHighlight,
    RouteLabel,
    RouteTitlePipe,
    TextPipe,
  ],
  templateUrl: './route-card.html',
  styleUrl: './route-card.scss',
})
export class RouteCard {
  readonly route = input.required<Route>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
