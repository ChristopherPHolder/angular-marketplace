import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** The files by their preview, large enough to recognise. */
@Component({
  selector: 'entity-media-asset-wall',
  imports: [MarketLink, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-wall.html',
  styleUrl: './media-asset-wall.scss',
})
export class MediaAssetWall {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.mediaAssets().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.mediaAssets().length - this.pictured().length,
  );
}
