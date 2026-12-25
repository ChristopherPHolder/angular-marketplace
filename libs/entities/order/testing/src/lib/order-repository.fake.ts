import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import {
  Order,
  OrderDraft,
  ORDER_KIND,
} from '@marketplace/entities/order/model';
import { orderMother } from './order.mother';

/** Keeps orders in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class OrderRepositoryFake extends KindRepositoryFake<Order, OrderDraft> {
  readonly kind = ORDER_KIND;
  protected readonly mother = orderMother;
}

export function provideOrderRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    OrderRepositoryFake,
    { provide: OrderRepository, useExisting: OrderRepositoryFake },
  ]);
}
