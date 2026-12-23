import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_KIND_OPTIONS,
  MediaAsset,
} from '@marketplace/entities/media-asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** Files in the order of uploaded, month by month. */
@Component({
  selector: 'entity-media-asset-timeline',
  imports: [DatePipe, MarketLink, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-timeline.html',
  styleUrl: './media-asset-timeline.scss',
})
export class MediaAssetTimeline {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.mediaAssets()
      .filter((one) => one.uploadedAt)
      .sort((a, b) => (a.uploadedAt ?? '').localeCompare(b.uploadedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, MediaAsset[]>();
    for (const one of dated) {
      const month = (one.uploadedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MEDIA_ASSET_KIND_OPTIONS = MEDIA_ASSET_KIND_OPTIONS;
}
