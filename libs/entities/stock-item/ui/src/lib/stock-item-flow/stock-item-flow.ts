import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  STOCK_ITEM_STATUSES,
  StockItem,
  nextStockItemStatuses,
} from '@marketplace/entities/stock-item/model';

/** Every status one stock item can have, where it is now and what may come next. */
@Component({
  selector: 'entity-stock-item-flow',
  imports: [TextPipe],
  templateUrl: './stock-item-flow.html',
  styleUrl: './stock-item-flow.scss',
})
export class StockItemFlow {
  readonly stockItem = input.required<StockItem>();

  protected readonly looking = linkedSignal(() => this.stockItem().status);
  protected readonly steps = computed(() => {
    const next = nextStockItemStatuses(this.stockItem());
    return STOCK_ITEM_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.stockItem().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextStockItemStatuses({
      ...this.stockItem(),
      status: this.looking(),
    });
    return STOCK_ITEM_STATUSES.filter(({ value }) => next.includes(value));
  });
}
