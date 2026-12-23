import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  STOCK_MOVEMENT_STATUSES,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';

/** How many stock movements there are of each kind and what they add up to. */
@Component({
  selector: 'entity-stock-movement-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './stock-movement-breakdown.html',
  styleUrl: './stock-movement-breakdown.scss',
})
export class StockMovementBreakdown {
  readonly stockMovements = input.required<readonly StockMovement[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? STOCK_MOVEMENT_STATUSES : STOCK_MOVEMENT_KIND_OPTIONS;
    const all = this.stockMovements();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.quantity ?? 0), 0),
      };
    });
  });
}
