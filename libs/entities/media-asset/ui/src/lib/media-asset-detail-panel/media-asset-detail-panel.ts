import { Component, input, signal } from '@angular/core';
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

/** Everything about one file beside a list, in groups that fold. */
@Component({
  selector: 'entity-media-asset-detail-panel',
  imports: [DatePipe, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-detail-panel.html',
  styleUrl: './media-asset-detail-panel.scss',
})
export class MediaAssetDetailPanel {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MEDIA_ASSET_KIND_OPTIONS = MEDIA_ASSET_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.mediaAsset().id);
    this.copied.set(true);
  }
}
