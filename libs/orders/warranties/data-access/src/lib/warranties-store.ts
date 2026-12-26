import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What is still covered. */
@Service()
export class WarrantiesStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'orders/warranties';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly always = { side: 'buying' } as const;
  readonly listings = moreOf(ListingLoader, { side: 'buying' });
  readonly listing = oneOf(ListingLoader);
}
