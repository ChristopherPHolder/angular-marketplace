import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What comes again by itself. */
@Service()
export class SubscriptionsStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'purchase/subscriptions';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['cancelled'] as const;
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly leavesTracesIn = [inject(PaymentsStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
