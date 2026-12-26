import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import { HistoryStore } from '@marketplace/orders/history/data-access';

/** Stopping an order in time. */
@Service()
export class CancellationsStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'orders/cancellations';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly leavesTracesIn = [inject(HistoryStore)];

  /**
   * Stops it. Whatever was paid goes back by itself.
   *
   * @param why for the seller, if somebody wants to say
   */
  async cancel(order: Order, why?: string): Promise<Order> {
    const note = [order.note, why].filter(Boolean).join('\n') || undefined;
    const cancelled = await this.change(order.id, {
      status: 'cancelled',
      note,
    });
    this.notifier.push({
      topic: 'order.cancelled',
      text: 'Order {number} is cancelled',
      values: { number: order.number },
    });
    return cancelled;
  }
}
