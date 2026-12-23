import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** The numbers of all files together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-media-asset-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './media-asset-figures.html',
  styleUrl: './media-asset-figures.scss',
})
export class MediaAssetFigures {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly bytes = computed(() =>
    this.figure(
      this.mediaAssets().map((one) => one.bytes),
      undefined,
    ),
  );
  protected readonly seconds = computed(() =>
    this.figure(
      this.mediaAssets().map((one) => one.seconds),
      undefined,
    ),
  );
  protected readonly clipStart = computed(() =>
    this.figure(
      this.mediaAssets().map((one) => one.clipStart),
      undefined,
    ),
  );
  protected readonly clipEnd = computed(() =>
    this.figure(
      this.mediaAssets().map((one) => one.clipEnd),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
