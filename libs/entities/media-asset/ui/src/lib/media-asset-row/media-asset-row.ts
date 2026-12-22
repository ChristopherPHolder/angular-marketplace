import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  mediaAssetOption,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-media-asset-row',
  imports: [Badge, CardLink, DatePipe, Image, MarketLink, NumberPipe, TextPipe],
  templateUrl: './media-asset-row.html',
  styleUrl: './media-asset-row.scss',
})
export class MediaAssetRow {
  readonly mediaAsset = input.required<MediaAsset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => mediaAssetTitle(this.mediaAsset()));
  protected readonly status = computed(() =>
    mediaAssetOption(MEDIA_ASSET_STATUSES, this.mediaAsset().status),
  );
  protected readonly kindOption = computed(() =>
    mediaAssetOption(MEDIA_ASSET_KIND_OPTIONS, this.mediaAsset().kind),
  );
}
