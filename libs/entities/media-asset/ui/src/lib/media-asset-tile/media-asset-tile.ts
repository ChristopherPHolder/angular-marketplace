import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  MediaAsset,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-media-asset-tile',
  imports: [CardLink, Image, MarketLink, NumberPipe],
  templateUrl: './media-asset-tile.html',
  styleUrl: './media-asset-tile.scss',
})
export class MediaAssetTile {
  readonly mediaAsset = input.required<MediaAsset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => mediaAssetTitle(this.mediaAsset()));
}
