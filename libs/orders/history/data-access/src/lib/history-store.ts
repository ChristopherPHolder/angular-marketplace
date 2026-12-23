import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderStatus } from '@marketplace/entities/order/model';

/** What somebody bought so far. */
@Service()
export class HistoryStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(OrderRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Orders, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    const found = this.ordersLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('order.placed')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'placed' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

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

  async move(order: Order, status: OrderStatus): Promise<Order> {
    const moved = await this.repository.change(order.id, { status });
    this.refresh();
    return moved;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
