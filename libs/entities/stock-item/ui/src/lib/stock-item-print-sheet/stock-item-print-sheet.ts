import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

import { StockItemLabel } from '../stock-item-label/stock-item-label';
import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** One stock item on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-stock-item-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    StockItemLabel,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-print-sheet.html',
  styleUrl: './stock-item-print-sheet.scss',
})
export class StockItemPrintSheet {
  readonly stockItem = input.required<StockItem>();

  protected print(): void {
    globalThis.print?.();
  }
}
