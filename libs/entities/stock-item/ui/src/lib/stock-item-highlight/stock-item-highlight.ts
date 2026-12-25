import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  StockItem,
  availableQuantity,
  isRunningLow,
} from '@marketplace/entities/stock-item/model';

/** What people look for in a stock item. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-stock-item-highlight',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './stock-item-highlight.html',
})
export class StockItemHighlight {
  readonly stockItem = input.required<StockItem>();

  protected readonly available = computed(() =>
    availableQuantity(this.stockItem()),
  );
  protected readonly isLow = computed(() => isRunningLow(this.stockItem()));
}
