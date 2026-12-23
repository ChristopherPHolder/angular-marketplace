import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import { ContractLoader } from '@marketplace/entities/contract/data-access';
import { Contract } from '@marketplace/entities/contract/model';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<OrderStatus>[] = [
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Agreed quantities that are called off over time. */
@Service()
export class BlanketOrdersStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly contractsLoader = inject(ContractLoader);
  private readonly repository = inject(OrderRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  contracts(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Contract> | undefined> {
    return this.contractsLoader.list(request);
  }

  contract(id: () => string | undefined): ResourceRef<Contract | undefined> {
    return this.contractsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `set-up-a-blanket-order`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `procurement/blanket-orders/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
