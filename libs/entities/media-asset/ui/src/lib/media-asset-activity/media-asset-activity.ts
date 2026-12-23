import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { MediaAsset } from '@marketplace/entities/media-asset/model';

import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** What happened to one file and what is still ahead, from its dates. */
@Component({
  selector: 'entity-media-asset-activity',
  imports: [DatePipe, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-activity.html',
  styleUrl: './media-asset-activity.scss',
})
export class MediaAssetActivity {
  readonly mediaAsset = input.required<MediaAsset>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Uploaded', at: this.mediaAsset().uploadedAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
