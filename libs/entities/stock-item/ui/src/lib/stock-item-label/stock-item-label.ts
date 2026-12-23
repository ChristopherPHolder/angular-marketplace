import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  STOCK_ITEM_STATUSES,
  StockItem,
  stockItemOption,
} from '@marketplace/entities/stock-item/model';

/** Where it stands, in a word and a color: available, being checked, blocked, written off. */
@Component({
  selector: 'entity-stock-item-label',
  imports: [Badge, TextPipe],
  templateUrl: './stock-item-label.html',
  styleUrl: './stock-item-label.scss',
})
export class StockItemLabel {
  readonly stockItem = input.required<StockItem>();

  protected readonly status = computed(() =>
    stockItemOption(STOCK_ITEM_STATUSES, this.stockItem().status),
  );
}
