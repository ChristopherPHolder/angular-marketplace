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
  STOCK_ITEM_STATUSES,
  StockItem,
  nextStockItemStatuses,
} from '@marketplace/entities/stock-item/model';

import { StockItemLabel } from '../stock-item-label/stock-item-label';
import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** Tick several stock to take them out as a table or move them on together. */
@Component({
  selector: 'entity-stock-item-bulk',
  imports: [NumberPipe, StockItemLabel, StockItemTitlePipe, TextPipe],
  templateUrl: './stock-item-bulk.html',
  styleUrl: './stock-item-bulk.scss',
})
export class StockItemBulk {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: StockItem['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.stockItems().filter(({ id }) => this.chosen().has(id));
    return STOCK_ITEM_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextStockItemStatuses(one).includes(value)),
    );
  });

  protected move(status: StockItem['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.stockItems().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'unitCost',
      'bestBefore',
      'quantity',
      'reserved',
      'onOrder',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.stockItems()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
