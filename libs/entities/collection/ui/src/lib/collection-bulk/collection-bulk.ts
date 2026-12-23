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
  COLLECTION_STATUSES,
  Collection,
  nextCollectionStatuses,
} from '@marketplace/entities/collection/model';

import { CollectionLabel } from '../collection-label/collection-label';
import { CollectionTitlePipe } from '../collection-title-pipe';

/** Tick several collections to take them out as a table or move them on together. */
@Component({
  selector: 'entity-collection-bulk',
  imports: [CollectionLabel, CollectionTitlePipe, NumberPipe, TextPipe],
  templateUrl: './collection-bulk.html',
  styleUrl: './collection-bulk.scss',
})
export class CollectionBulk {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Collection['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.collections().filter(({ id }) => this.chosen().has(id));
    return COLLECTION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCollectionStatuses(one).includes(value)),
    );
  });

  protected move(status: Collection['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.collections().map(({ id }) => id)));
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
      'followers',
      'updatedAt',
      'featured',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.collections()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
