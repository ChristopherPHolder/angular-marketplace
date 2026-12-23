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
  ASSET_STATUSES,
  Asset,
  nextAssetStatuses,
} from '@marketplace/entities/asset/model';

import { AssetLabel } from '../asset-label/asset-label';
import { AssetTitlePipe } from '../asset-title-pipe';

/** Tick several things to lend to take them out as a table or move them on together. */
@Component({
  selector: 'entity-asset-bulk',
  imports: [AssetLabel, AssetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './asset-bulk.html',
  styleUrl: './asset-bulk.scss',
})
export class AssetBulk {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Asset['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.assets().filter(({ id }) => this.chosen().has(id));
    return ASSET_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextAssetStatuses(one).includes(value)),
    );
  });

  protected move(status: Asset['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.assets().map(({ id }) => id)));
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
      'condition',
      'dayRate',
      'serviceDueAt',
      'deposit',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.assets()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
