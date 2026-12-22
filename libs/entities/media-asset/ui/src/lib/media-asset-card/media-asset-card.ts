import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MediaAssetHighlight } from '../media-asset-highlight/media-asset-highlight';
import { MediaAssetLabel } from '../media-asset-label/media-asset-label';
import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** File for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-media-asset-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MediaAssetHighlight,
    MediaAssetLabel,
    MediaAssetTitlePipe,
    TextPipe,
  ],
  templateUrl: './media-asset-card.html',
  styleUrl: './media-asset-card.scss',
})
export class MediaAssetCard {
  readonly mediaAsset = input.required<MediaAsset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
