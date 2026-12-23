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
  STORAGE_PLACE_STATUSES,
  StoragePlace,
  nextStoragePlaceStatuses,
} from '@marketplace/entities/storage-place/model';

import { StoragePlaceLabel } from '../storage-place-label/storage-place-label';
import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** Tick several storage places to take them out as a table or move them on together. */
@Component({
  selector: 'entity-storage-place-bulk',
  imports: [NumberPipe, StoragePlaceLabel, StoragePlaceTitlePipe, TextPipe],
  templateUrl: './storage-place-bulk.html',
  styleUrl: './storage-place-bulk.scss',
})
export class StoragePlaceBulk {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: StoragePlace['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.storagePlaces().filter(({ id }) =>
      this.chosen().has(id),
    );
    return STORAGE_PLACE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextStoragePlaceStatuses(one).includes(value)),
    );
  });

  protected move(status: StoragePlace['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.storagePlaces().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'zone',
      'capacity',
      'used',
      'column',
      'row',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.storagePlaces()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
