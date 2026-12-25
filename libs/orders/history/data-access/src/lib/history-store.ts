import { ResourceRef, Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';

/** What somebody bought so far. */
@Service()
export class HistoryStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'orders/history';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly hears = ['order.placed'];
  private readonly listingsLoader = inject(ListingLoader);

  /** What these cost today, and whether they are still there. */
  listings(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingsLoader.many(ids);
  }

  /** Somebody picked it up, or found it at their door. */
  confirm(order: Order): Promise<Order> {
    return this.move(order, 'delivered');
  }
}
