import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { StoreLoader } from '@marketplace/entities/store/data-access';
import { Store } from '@marketplace/entities/store/model';

/** Finds what the store fulfilment of a page show. */
@Service()
export class StoreFulfilmentStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly storesLoader = inject(StoreLoader);

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  stores(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Store> | undefined> {
    return this.storesLoader.list(request);
  }

  shop(id: () => string | undefined): ResourceRef<Store | undefined> {
    return this.storesLoader.one(id);
  }
}
