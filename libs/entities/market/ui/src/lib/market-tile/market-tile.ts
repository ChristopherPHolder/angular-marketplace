import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Market } from '@marketplace/entities/market/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketTitlePipe } from '../market-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-market-tile',
  imports: [Avatar, CardLink, MarketLink, MarketTitlePipe, NumberPipe],
  templateUrl: './market-tile.html',
  styleUrl: './market-tile.scss',
})
export class MarketTile {
  readonly market = input.required<Market>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
