import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Finds what the splits of a page show. */
@Service()
export class SplitsStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }
}
