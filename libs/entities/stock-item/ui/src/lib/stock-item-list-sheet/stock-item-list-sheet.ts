import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** All stock as one table for paper, with sums below. */
@Component({
  selector: 'entity-stock-item-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, StockItemTitlePipe, TextPipe],
  templateUrl: './stock-item-list-sheet.html',
  styleUrl: './stock-item-list-sheet.scss',
})
export class StockItemListSheet {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.stockItems();
    return {
      unitCost: all.reduce(
        (total, one) => total + (one.unitCost?.amount ?? 0),
        0,
      ),
      quantity: all.reduce((total, one) => total + (one.quantity ?? 0), 0),
      reserved: all.reduce((total, one) => total + (one.reserved ?? 0), 0),
      onOrder: all.reduce((total, one) => total + (one.onOrder ?? 0), 0),
      reorderAt: all.reduce((total, one) => total + (one.reorderAt ?? 0), 0),
      reorderTo: all.reduce((total, one) => total + (one.reorderTo ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.stockItems().find((one) => one.unitCost)?.unitCost?.currency ??
      'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
