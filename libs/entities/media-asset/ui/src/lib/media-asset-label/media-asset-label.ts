import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  MediaAsset,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-media-asset-label',
  imports: [Icon, MarketLink],
  templateUrl: './media-asset-label.html',
  styleUrl: './media-asset-label.scss',
})
export class MediaAssetLabel {
  readonly mediaAsset = input.required<MediaAsset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => mediaAssetTitle(this.mediaAsset()));
}
