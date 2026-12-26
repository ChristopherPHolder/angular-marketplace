import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { RewardLoader } from '@marketplace/entities/reward/data-access';

/** Points that were turned into something. */
@Service()
export class RedemptionsStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'rewards/redemptions';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['cancelled'] as const;
  readonly rewards = moreOf(RewardLoader);
  readonly reward = oneOf(RewardLoader);
}
