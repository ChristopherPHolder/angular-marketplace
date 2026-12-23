import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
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
const STEPS: readonly NextStep<OrderStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
  { value: 'preparing', label: 'Start preparing' },
  { value: 'shipped', label: 'Mark as sent' },
  { value: 'delivered', label: 'Mark as delivered' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Looking into orders. */
@Service()
export class OrderAdminStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(OrderRepository);
  private readonly version = signal(0);

  /** Orders, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    const found = this.ordersLoader.list(request);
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

  /** What can be done with this one now. */
  steps(order: Order): readonly NextStep<OrderStatus>[] {
    const next = nextOrderStatuses(order);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(order: Order, status: OrderStatus): Promise<Order> {
    const moved = await this.repository.change(order.id, { status });
    this.refresh();
    return moved;
  }

  async place(draft: OrderDraft): Promise<Order> {
    const order = await this.repository.create(draft);
    this.refresh();
    return order;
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

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }
}
