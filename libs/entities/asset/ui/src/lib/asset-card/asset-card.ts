import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Asset } from '@marketplace/entities/asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetHighlight } from '../asset-highlight/asset-highlight';
import { AssetLabel } from '../asset-label/asset-label';
import { AssetTitlePipe } from '../asset-title-pipe';

/** Thing to lend for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-asset-card',
  imports: [
    AssetHighlight,
    AssetLabel,
    AssetTitlePipe,
    Card,
    CardLink,
    Image,
    MarketLink,
  ],
  templateUrl: './asset-card.html',
  styleUrl: './asset-card.scss',
})
export class AssetCard {
  readonly asset = input.required<Asset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
