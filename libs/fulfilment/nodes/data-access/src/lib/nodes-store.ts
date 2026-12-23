import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { StoreLoader } from '@marketplace/entities/store/data-access';
import { Store } from '@marketplace/entities/store/model';

/** Finds what the nodes of a page show. */
@Service()
export class NodesStore {
  private readonly storesLoader = inject(StoreLoader);
  private readonly stockItemsLoader = inject(StockItemLoader);

  stores(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Store> | undefined> {
    return this.storesLoader.list(request);
  }

  shop(id: () => string | undefined): ResourceRef<Store | undefined> {
    return this.storesLoader.one(id);
  }

  stockItems(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    return this.stockItemsLoader.list(request);
  }

  stockItem(id: () => string | undefined): ResourceRef<StockItem | undefined> {
    return this.stockItemsLoader.one(id);
  }
}
