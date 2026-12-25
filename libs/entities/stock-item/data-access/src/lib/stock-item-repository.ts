import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  StockItem,
  StockItemDraft,
  STOCK_ITEM_KIND,
} from '@marketplace/entities/stock-item/model';

/** The stock of the current market, from our own backend. */
@Service()
export class StockItemRepository extends KindRepository<
  StockItem,
  StockItemDraft
> {
  readonly kind = STOCK_ITEM_KIND;
}
