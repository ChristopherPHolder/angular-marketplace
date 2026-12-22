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
} from '@marketplace/entities/media-asset/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-media-asset-summary',
  imports: [Badge, DatePipe, Image, NumberPipe, TextPipe],
  templateUrl: './media-asset-summary.html',
  styleUrl: './media-asset-summary.scss',
})
export class MediaAssetSummary {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly status = computed(() =>
    mediaAssetOption(MEDIA_ASSET_STATUSES, this.mediaAsset().status),
  );
  protected readonly kindOption = computed(() =>
    mediaAssetOption(MEDIA_ASSET_KIND_OPTIONS, this.mediaAsset().kind),
  );
}
