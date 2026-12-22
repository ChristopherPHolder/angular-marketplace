import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  mediaAssetOption,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MediaAssetHighlight } from '../media-asset-highlight/media-asset-highlight';

/** File for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-media-asset-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MediaAssetHighlight,
    TextPipe,
  ],
  templateUrl: './media-asset-card.html',
  styleUrl: './media-asset-card.scss',
})
export class MediaAssetCard {
  readonly mediaAsset = input.required<MediaAsset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => mediaAssetTitle(this.mediaAsset()));
  protected readonly status = computed(() =>
    mediaAssetOption(MEDIA_ASSET_STATUSES, this.mediaAsset().status),
  );
}
