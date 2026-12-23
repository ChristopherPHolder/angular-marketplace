import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Asset } from '@marketplace/entities/asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetTitlePipe } from '../asset-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-asset-tile',
  imports: [AssetTitlePipe, CardLink, Image, MarketLink, MoneyPipe],
  templateUrl: './asset-tile.html',
  styleUrl: './asset-tile.scss',
})
export class AssetTile {
  readonly asset = input.required<Asset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
