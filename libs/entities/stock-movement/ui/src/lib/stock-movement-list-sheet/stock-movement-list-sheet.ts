import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';

import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** All stock movements as one table for paper, with sums below. */
@Component({
  selector: 'entity-stock-movement-list-sheet',
  imports: [DatePipe, NumberPipe, StockMovementTitlePipe, TextPipe],
  templateUrl: './stock-movement-list-sheet.html',
  styleUrl: './stock-movement-list-sheet.scss',
})
export class StockMovementListSheet {
  readonly stockMovements = input.required<readonly StockMovement[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.stockMovements();
    return {
      quantity: all.reduce((total, one) => total + (one.quantity ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STOCK_MOVEMENT_KIND_OPTIONS = STOCK_MOVEMENT_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
