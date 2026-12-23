import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';
import { StockItem } from '@marketplace/entities/stock-item/model';

/** Finds what the availability promise of a page show. */
@Service()
export class AvailabilityPromiseStore {
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly ordersLoader = inject(OrderLoader);

  stockItems(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    return this.stockItemsLoader.list(request);
  }

  stockItem(id: () => string | undefined): ResourceRef<StockItem | undefined> {
    return this.stockItemsLoader.one(id);
  }

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }
}
