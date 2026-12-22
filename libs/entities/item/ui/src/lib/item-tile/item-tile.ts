import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Item } from '@marketplace/entities/item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ItemTitlePipe } from '../item-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-item-tile',
  imports: [CardLink, Image, ItemTitlePipe, MarketLink, MoneyPipe],
  templateUrl: './item-tile.html',
  styleUrl: './item-tile.scss',
})
export class ItemTile {
  readonly item = input.required<Item>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
