import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Orders from dealers, and what holds them back today. */
@Service()
export class HomeStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'wholesale/home';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = [
    'paid',
    'preparing',
    'cancelled',
  ] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
