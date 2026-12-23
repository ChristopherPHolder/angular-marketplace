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
  STORE_STATUSES,
  Store,
  nextStoreStatuses,
} from '@marketplace/entities/store/model';

import { StoreLabel } from '../store-label/store-label';
import { StoreTitlePipe } from '../store-title-pipe';

/** Tick several stores to take them out as a table or move them on together. */
@Component({
  selector: 'entity-store-bulk',
  imports: [NumberPipe, StoreLabel, StoreTitlePipe, TextPipe],
  templateUrl: './store-bulk.html',
  styleUrl: './store-bulk.scss',
})
export class StoreBulk {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Store['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.stores().filter(({ id }) => this.chosen().has(id));
    return STORE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextStoreStatuses(one).includes(value)),
    );
  });

  protected move(status: Store['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.stores().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'area',
      'openedAt',
      'name',
      'street',
      'postalCode',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.stores()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
