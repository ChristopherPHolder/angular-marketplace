import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_KIND_OPTIONS,
  MediaAsset,
} from '@marketplace/entities/media-asset/model';

import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** All files as one table for paper, with sums below. */
@Component({
  selector: 'entity-media-asset-list-sheet',
  imports: [DatePipe, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-list-sheet.html',
  styleUrl: './media-asset-list-sheet.scss',
})
export class MediaAssetListSheet {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.mediaAssets();
    return {
      bytes: all.reduce((total, one) => total + (one.bytes ?? 0), 0),
      seconds: all.reduce((total, one) => total + (one.seconds ?? 0), 0),
      clipStart: all.reduce((total, one) => total + (one.clipStart ?? 0), 0),
      clipEnd: all.reduce((total, one) => total + (one.clipEnd ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MEDIA_ASSET_KIND_OPTIONS = MEDIA_ASSET_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
