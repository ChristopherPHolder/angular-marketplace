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
  ITEM_STATUSES,
  Item,
  nextItemStatuses,
} from '@marketplace/entities/item/model';

import { ItemLabel } from '../item-label/item-label';
import { ItemTitlePipe } from '../item-title-pipe';

/** Tick several items to take them out as a table or move them on together. */
@Component({
  selector: 'entity-item-bulk',
  imports: [ItemLabel, ItemTitlePipe, NumberPipe, TextPipe],
  templateUrl: './item-bulk.html',
  styleUrl: './item-bulk.scss',
})
export class ItemBulk {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Item['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.items().filter(({ id }) => this.chosen().has(id));
    return ITEM_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextItemStatuses(one).includes(value)),
    );
  });

  protected move(status: Item['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.items().map(({ id }) => id)));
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
      'price',
      'updatedAt',
      'weight',
      'completeness',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.items()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
