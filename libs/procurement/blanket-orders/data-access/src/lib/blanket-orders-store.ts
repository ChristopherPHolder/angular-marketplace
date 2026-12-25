import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** Agreed quantities that are called off over time. */
@Service()
export class BlanketOrdersStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'procurement/blanket-orders';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['cancelled'] as const;
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
