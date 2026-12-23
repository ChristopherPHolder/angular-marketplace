import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
  untracked,
} from '@angular/core';
import {
  ListRequest,
  Page,
  reloadOn,
  wholeList,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import {
  Order,
  OrderDraft,
  OrderStatus,
  nextOrderStatuses,
} from '@marketplace/entities/order/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** What can be done here. Others may do more elsewhere. */
const ALLOWED: readonly OrderStatus[] = [
  'preparing',
  'ready',
  'shipped',
  'cancelled',
];

/** Busier sellers look at the reports of insights. */
const MOST_TO_COUNT = 1000;

/** What a seller sold. */
@Service()
export class SalesStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly repository = inject(OrderRepository);
  private readonly notifications = inject(Notifications);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Orders, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    const found = this.ordersLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('order.placed')();
      this.notifications.about('order.cancelled')();
    });
  }

  /** Everything sold from this day on, such as `2026-05-01`, to count with. */
  since(day: () => string): ResourceRef<readonly Order[] | undefined> {
    const { market } = this.market.configuration();
    const found = resource({
      id: `sales:${market}:${untracked(day)}`,
      params: day,
      loader: ({ params: from }) =>
        wholeList(
          (asked) =>
            this.repository.list({
              ...asked,
              side: 'selling',
              sort: '-placedAt',
              filters: { placedAt: `${from}..` },
            }),
          MOST_TO_COUNT,
        ),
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

  /** What is on its way for one sale, and what came back. */
  parcels(
    orderId: () => string | undefined,
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(() => {
      const id = orderId();
      return id ? { side: 'selling', filters: { orderId: id } } : undefined;
    });
  }

  /** What its buyer isn’t happy with. */
  problems(
    orderId: () => string | undefined,
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(() => {
      const id = orderId();
      return id ? { side: 'selling', filters: { orderId: id } } : undefined;
    });
  }

  /** What can be done with this one now. */
  steps(order: Order): readonly OrderStatus[] {
    return nextOrderStatuses(order).filter((status) =>
      ALLOWED.includes(status),
    );
  }

  async move(order: Order, status: OrderStatus): Promise<Order> {
    const moved = await this.repository.change(order.id, { status });
    this.refresh();
    return moved;
  }

  async change(id: string, changes: Partial<OrderDraft>): Promise<Order> {
    const order = await this.repository.change(id, changes);
    this.refresh();
    return order;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
