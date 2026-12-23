import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { StockMovement } from '@marketplace/entities/stock-movement/model';

import { StockMovementBoard } from '../stock-movement-board/stock-movement-board';
import { StockMovementMonth } from '../stock-movement-month/stock-movement-month';
import { StockMovementTimeline } from '../stock-movement-timeline/stock-movement-timeline';
import { StockMovementComparison } from '../stock-movement-comparison/stock-movement-comparison';
import { StockMovementBreakdown } from '../stock-movement-breakdown/stock-movement-breakdown';
import { StockMovementListSheet } from '../stock-movement-list-sheet/stock-movement-list-sheet';
import { StockMovementBulk } from '../stock-movement-bulk/stock-movement-bulk';

/** The stock movements of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-stock-movement-ways',
  imports: [
    StockMovementBoard,
    StockMovementBreakdown,
    StockMovementBulk,
    StockMovementComparison,
    StockMovementListSheet,
    StockMovementMonth,
    StockMovementTimeline,
    TextPipe,
  ],
  templateUrl: './stock-movement-ways.html',
  styleUrl: './stock-movement-ways.scss',
})
export class StockMovementWays {
  readonly stockMovements = input.required<readonly StockMovement[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: StockMovement['status'];
  }>();

  protected readonly way = signal('list');
}
