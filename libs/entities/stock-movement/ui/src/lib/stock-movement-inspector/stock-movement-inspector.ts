import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { StockMovement } from '@marketplace/entities/stock-movement/model';

import { StockMovementDetailPanel } from '../stock-movement-detail-panel/stock-movement-detail-panel';
import { StockMovementPrintSheet } from '../stock-movement-print-sheet/stock-movement-print-sheet';
import { StockMovementQuickEdit } from '../stock-movement-quick-edit/stock-movement-quick-edit';
import { StockMovementActivity } from '../stock-movement-activity/stock-movement-activity';
import { StockMovementFlow } from '../stock-movement-flow/stock-movement-flow';

/** More ways to look at one stock movement. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-stock-movement-inspector',
  imports: [
    StockMovementActivity,
    StockMovementDetailPanel,
    StockMovementFlow,
    StockMovementPrintSheet,
    StockMovementQuickEdit,
    TextPipe,
  ],
  templateUrl: './stock-movement-inspector.html',
  styleUrl: './stock-movement-inspector.scss',
})
export class StockMovementInspector {
  readonly stockMovement = input.required<StockMovement>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<StockMovement>>();

  protected readonly way = signal('');
}
