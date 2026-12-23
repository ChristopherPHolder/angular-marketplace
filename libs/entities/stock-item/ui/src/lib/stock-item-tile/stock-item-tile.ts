import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-stock-item-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, StockItemTitlePipe],
  templateUrl: './stock-item-tile.html',
  styleUrl: './stock-item-tile.scss',
})
export class StockItemTile {
  readonly stockItem = input.required<StockItem>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
