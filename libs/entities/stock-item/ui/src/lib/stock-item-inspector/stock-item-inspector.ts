import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

import { StockItemDetailPanel } from '../stock-item-detail-panel/stock-item-detail-panel';
import { StockItemPrintSheet } from '../stock-item-print-sheet/stock-item-print-sheet';
import { StockItemQuickEdit } from '../stock-item-quick-edit/stock-item-quick-edit';
import { StockItemActivity } from '../stock-item-activity/stock-item-activity';
import { StockItemFlow } from '../stock-item-flow/stock-item-flow';

/** More ways to look at one stock item. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-stock-item-inspector',
  imports: [
    StockItemActivity,
    StockItemDetailPanel,
    StockItemFlow,
    StockItemPrintSheet,
    StockItemQuickEdit,
    TextPipe,
  ],
  templateUrl: './stock-item-inspector.html',
  styleUrl: './stock-item-inspector.scss',
})
export class StockItemInspector {
  readonly stockItem = input.required<StockItem>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<StockItem>>();

  protected readonly way = signal('');
}
