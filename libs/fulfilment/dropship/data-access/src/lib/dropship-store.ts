import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';
import { Supplier } from '@marketplace/entities/supplier/model';

/** Finds what the dropship of a page show. */
@Service()
export class DropshipStore {
  private readonly suppliersLoader = inject(SupplierLoader);
  private readonly ordersLoader = inject(OrderLoader);

  suppliers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    return this.suppliersLoader.list(request);
  }

  supplier(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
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
