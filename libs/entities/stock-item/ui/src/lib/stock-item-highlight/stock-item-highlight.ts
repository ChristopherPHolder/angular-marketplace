import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  StockItem,
  availableQuantity,
  isRunningLow,
} from '@marketplace/entities/stock-item/model';

/** What people look for in a stock item. Every larger view has it in it. */
@Component({
  selector: 'entity-stock-item-highlight',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './stock-item-highlight.html',
  styleUrl: './stock-item-highlight.scss',
})
export class StockItemHighlight {
  readonly stockItem = input.required<StockItem>();

  protected readonly available = computed(() =>
    availableQuantity(this.stockItem()),
  );
  protected readonly isLow = computed(() => isRunningLow(this.stockItem()));
}
