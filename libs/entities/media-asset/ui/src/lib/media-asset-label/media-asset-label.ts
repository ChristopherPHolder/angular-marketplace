import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  mediaAssetOption,
} from '@marketplace/entities/media-asset/model';

/** Where it stands, in a word and a color: processing, ready, rejected, archived. */
@Component({
  selector: 'entity-media-asset-label',
  imports: [Badge, TextPipe],
  templateUrl: './media-asset-label.html',
  styleUrl: './media-asset-label.scss',
})
export class MediaAssetLabel {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly status = computed(() =>
    mediaAssetOption(MEDIA_ASSET_STATUSES, this.mediaAsset().status),
  );
}
