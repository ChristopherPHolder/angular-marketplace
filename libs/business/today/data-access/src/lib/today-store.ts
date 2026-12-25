import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Buying for a company, at a glance. */
@Service()
export class TodayStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'business/today';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
