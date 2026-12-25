import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  StockItem,
  StockItemDraft,
} from '@marketplace/entities/stock-item/model';
import {
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** What a store has on hand. */
@Service()
export class StoreStockStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'stores/store-stock';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly leavesTracesIn = [inject(DirectoryStore)];
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
