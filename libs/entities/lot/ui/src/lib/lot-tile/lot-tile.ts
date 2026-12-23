import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotTitlePipe } from '../lot-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-lot-tile',
  imports: [CardLink, Image, LotTitlePipe, MarketLink, MoneyPipe],
  templateUrl: './lot-tile.html',
  styleUrl: './lot-tile.scss',
})
export class LotTile {
  readonly lot = input.required<Lot>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
