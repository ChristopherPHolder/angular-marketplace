import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  STOCK_ITEM_STATUSES,
  StockItem,
} from '@marketplace/entities/stock-item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** Stock in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-stock-item-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-board.html',
  styleUrl: './stock-item-board.scss',
})
export class StockItemBoard {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    STOCK_ITEM_STATUSES.map((status) => {
      const all = this.stockItems().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.unitCost?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.stockItems().find((one) => one.unitCost)?.unitCost?.currency ??
      'EUR',
  );
}
