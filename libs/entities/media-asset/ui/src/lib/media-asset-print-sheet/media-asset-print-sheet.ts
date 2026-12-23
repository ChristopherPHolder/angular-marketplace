import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_KIND_OPTIONS,
  MediaAsset,
} from '@marketplace/entities/media-asset/model';

import { MediaAssetLabel } from '../media-asset-label/media-asset-label';
import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** One file on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-media-asset-print-sheet',
  imports: [
    DatePipe,
    MediaAssetLabel,
    MediaAssetTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './media-asset-print-sheet.html',
  styleUrl: './media-asset-print-sheet.scss',
})
export class MediaAssetPrintSheet {
  readonly mediaAsset = input.required<MediaAsset>();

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
