import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  mediaAssetOption,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

import { MediaAssetHighlight } from '../media-asset-highlight/media-asset-highlight';

/** The top of a page about one file. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-media-asset-header',
  imports: [Badge, DatePipe, Image, MediaAssetHighlight, NumberPipe, TextPipe],
  templateUrl: './media-asset-header.html',
  styleUrl: './media-asset-header.scss',
})
export class MediaAssetHeader {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly title = computed(() => mediaAssetTitle(this.mediaAsset()));
  protected readonly status = computed(() =>
    mediaAssetOption(MEDIA_ASSET_STATUSES, this.mediaAsset().status),
  );
  protected readonly kindOption = computed(() =>
    mediaAssetOption(MEDIA_ASSET_KIND_OPTIONS, this.mediaAsset().kind),
  );
}
