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
  MediaAsset,
  mediaAssetOption,
} from '@marketplace/entities/media-asset/model';

import { MediaAssetHighlight } from '../media-asset-highlight/media-asset-highlight';
import { MediaAssetLabel } from '../media-asset-label/media-asset-label';
import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** The top of a page about one file. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-media-asset-header',
  imports: [
    Badge,
    DatePipe,
    Image,
    MediaAssetHighlight,
    MediaAssetLabel,
    MediaAssetTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './media-asset-header.html',
  styleUrl: './media-asset-header.scss',
})
export class MediaAssetHeader {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly kindOption = computed(() =>
    mediaAssetOption(MEDIA_ASSET_KIND_OPTIONS, this.mediaAsset().kind),
  );
}
