import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  nextMediaAssetStatuses,
} from '@marketplace/entities/media-asset/model';

import { MediaAssetLabel } from '../media-asset-label/media-asset-label';
import { MediaAssetTitlePipe } from '../media-asset-title-pipe';

/** Tick several files to take them out as a table or move them on together. */
@Component({
  selector: 'entity-media-asset-bulk',
  imports: [MediaAssetLabel, MediaAssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './media-asset-bulk.html',
  styleUrl: './media-asset-bulk.scss',
})
export class MediaAssetBulk {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: MediaAsset['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.mediaAssets().filter(({ id }) => this.chosen().has(id));
    return MEDIA_ASSET_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextMediaAssetStatuses(one).includes(value)),
    );
  });

  protected move(status: MediaAsset['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.mediaAssets().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'bytes',
      'uploadedAt',
      'seconds',
      'clipStart',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.mediaAssets()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
