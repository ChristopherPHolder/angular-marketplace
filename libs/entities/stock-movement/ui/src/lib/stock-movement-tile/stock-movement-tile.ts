import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StockMovement } from '@marketplace/entities/stock-movement/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-stock-movement-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, StockMovementTitlePipe],
  templateUrl: './stock-movement-tile.html',
  styleUrl: './stock-movement-tile.scss',
})
export class StockMovementTile {
  readonly stockMovement = input.required<StockMovement>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
