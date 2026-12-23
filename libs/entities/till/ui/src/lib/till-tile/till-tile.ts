import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Till } from '@marketplace/entities/till/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TillTitlePipe } from '../till-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-till-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, TillTitlePipe],
  templateUrl: './till-tile.html',
  styleUrl: './till-tile.scss',
})
export class TillTile {
  readonly till = input.required<Till>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
