import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { PurchaseOrderLoader } from '@marketplace/entities/purchase-order/data-access';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

/** Finds what the backorders of a page show. */
@Service()
export class BackordersStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly purchaseOrdersLoader = inject(PurchaseOrderLoader);

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  purchaseOrders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<PurchaseOrder> | undefined> {
    return this.purchaseOrdersLoader.list(request);
  }

  purchaseOrder(
    id: () => string | undefined,
  ): ResourceRef<PurchaseOrder | undefined> {
    return this.purchaseOrdersLoader.one(id);
  }
}
