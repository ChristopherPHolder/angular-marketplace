import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';

import { StockMovementLabel } from '../stock-movement-label/stock-movement-label';
import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** One stock movement on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-stock-movement-print-sheet',
  imports: [
    DatePipe,
    NumberPipe,
    StockMovementLabel,
    StockMovementTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-movement-print-sheet.html',
  styleUrl: './stock-movement-print-sheet.scss',
})
export class StockMovementPrintSheet {
  readonly stockMovement = input.required<StockMovement>();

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
