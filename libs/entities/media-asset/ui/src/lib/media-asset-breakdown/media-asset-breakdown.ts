import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
  MediaAsset,
} from '@marketplace/entities/media-asset/model';

/** How many files there are of each kind and what they add up to. */
@Component({
  selector: 'entity-media-asset-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './media-asset-breakdown.html',
  styleUrl: './media-asset-breakdown.scss',
})
export class MediaAssetBreakdown {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? MEDIA_ASSET_STATUSES : MEDIA_ASSET_KIND_OPTIONS;
    const all = this.mediaAssets();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.bytes ?? 0), 0),
      };
    });
  });
}
