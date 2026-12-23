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
  STOCK_MOVEMENT_STATUSES,
  StockMovement,
  nextStockMovementStatuses,
} from '@marketplace/entities/stock-movement/model';

import { StockMovementLabel } from '../stock-movement-label/stock-movement-label';
import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** Tick several stock movements to take them out as a table or move them on together. */
@Component({
  selector: 'entity-stock-movement-bulk',
  imports: [NumberPipe, StockMovementLabel, StockMovementTitlePipe, TextPipe],
  templateUrl: './stock-movement-bulk.html',
  styleUrl: './stock-movement-bulk.scss',
})
export class StockMovementBulk {
  readonly stockMovements = input.required<readonly StockMovement[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: StockMovement['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.stockMovements().filter(({ id }) =>
      this.chosen().has(id),
    );
    return STOCK_MOVEMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextStockMovementStatuses(one).includes(value)),
    );
  });

  protected move(status: StockMovement['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.stockMovements().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = ['id', 'status', 'kind', 'quantity', 'movedAt'] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.stockMovements()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
