import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  nextMediaAssetStatuses,
} from '@marketplace/entities/media-asset/model';

/** Every status one file can have, where it is now and what may come next. */
@Component({
  selector: 'entity-media-asset-flow',
  imports: [TextPipe],
  templateUrl: './media-asset-flow.html',
  styleUrl: './media-asset-flow.scss',
})
export class MediaAssetFlow {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly looking = linkedSignal(() => this.mediaAsset().status);
  protected readonly steps = computed(() => {
    const next = nextMediaAssetStatuses(this.mediaAsset());
    return MEDIA_ASSET_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.mediaAsset().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextMediaAssetStatuses({
      ...this.mediaAsset(),
      status: this.looking(),
    });
    return MEDIA_ASSET_STATUSES.filter(({ value }) => next.includes(value));
  });
}
