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

/** Up to four files next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-media-asset-comparison',
  imports: [DatePipe, MarketLink, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-comparison.html',
  styleUrl: './media-asset-comparison.scss',
})
export class MediaAssetComparison {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.mediaAssets()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.mediaAssets().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    bytes: [...this.compared()].sort(
      (a, b) => (b.bytes ?? 0) - (a.bytes ?? 0),
    )[0]?.id,
    seconds: [...this.compared()].sort(
      (a, b) => (b.seconds ?? 0) - (a.seconds ?? 0),
    )[0]?.id,
    clipStart: [...this.compared()].sort(
      (a, b) => (b.clipStart ?? 0) - (a.clipStart ?? 0),
    )[0]?.id,
    clipEnd: [...this.compared()].sort(
      (a, b) => (b.clipEnd ?? 0) - (a.clipEnd ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof MediaAsset): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MEDIA_ASSET_KIND_OPTIONS = MEDIA_ASSET_KIND_OPTIONS;
}
