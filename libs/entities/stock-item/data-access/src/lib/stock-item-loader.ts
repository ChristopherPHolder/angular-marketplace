import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { StockItem } from '@marketplace/entities/stock-item/model';
import { StockItemRepository } from './stock-item-repository';

/** Loads stock for a page, and follows what is asked for. */
@Service()
export class StockItemLoader extends KindLoader<StockItem> {
  protected readonly repository = inject(StockItemRepository);
}
