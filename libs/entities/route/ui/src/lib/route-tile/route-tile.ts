import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Route } from '@marketplace/entities/route/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RouteTitlePipe } from '../route-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-route-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, RouteTitlePipe],
  templateUrl: './route-tile.html',
  styleUrl: './route-tile.scss',
})
export class RouteTile {
  readonly route = input.required<Route>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
