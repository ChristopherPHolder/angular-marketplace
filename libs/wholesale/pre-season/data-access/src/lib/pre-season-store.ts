import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { SeasonLoader } from '@marketplace/entities/season/data-access';

/** Orders placed months before the goods exist. */
@Service()
export class PreSeasonStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'wholesale/pre-season';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly seasons = moreOf(SeasonLoader);
  readonly season = oneOf(SeasonLoader);
}
