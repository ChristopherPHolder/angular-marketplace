import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  MediaAsset,
  fileSizeOf,
} from '@marketplace/entities/media-asset/model';

/** What people look for in a file. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-media-asset-highlight',
  imports: [Badge, NumberPipe],
  templateUrl: './media-asset-highlight.html',
})
export class MediaAssetHighlight {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly size = computed(() => fileSizeOf(this.mediaAsset()));
}
