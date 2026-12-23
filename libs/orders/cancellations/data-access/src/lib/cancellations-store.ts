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
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { HistoryStore } from '@marketplace/orders/history/data-access';

/** Stopping an order in time. */
@Service()
export class CancellationsStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly repository = inject(OrderRepository);
  private readonly notifications = inject(Notifications);
  private readonly history = inject(HistoryStore);
  private readonly version = signal(0);

  /** Orders, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    const found = this.ordersLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
    return reloadOn(found, this.version);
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

  /**
   * Stops it. Whatever was paid goes back by itself.
   *
   * @param why for the seller, if somebody wants to say
   */
  async cancel(order: Order, why?: string): Promise<Order> {
    const note = [order.note, why].filter(Boolean).join('\n') || undefined;
    const cancelled = await this.repository.change(order.id, {
      status: 'cancelled',
      note,
    });
    this.notifications.push({
      topic: 'order.cancelled',
      text: 'Order {number} is cancelled',
      values: { number: order.number },
    });
    this.refresh();
    return cancelled;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.history.refresh();
  }
}
