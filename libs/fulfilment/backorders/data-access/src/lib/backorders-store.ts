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
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
  PurchaseOrderStatus,
  nextPurchaseOrderStatuses,
} from '@marketplace/entities/purchase-order/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PurchaseOrderStatus>[] = [
  { value: 'ordered', label: 'Mark as ordered' },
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

/** Sold, but still on the way to us. */
@Service()
export class BackordersStore {
  private readonly purchaseOrdersLoader = inject(PurchaseOrderLoader);
  private readonly ordersLoader = inject(OrderLoader);
  private readonly repository = inject(PurchaseOrderRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Purchase orders, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<PurchaseOrder> | undefined> {
    const found = this.purchaseOrdersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<PurchaseOrder | undefined> {
    return this.purchaseOrdersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    purchaseOrder: PurchaseOrder,
  ): readonly NextStep<PurchaseOrderStatus>[] {
    const next = nextPurchaseOrderStatuses(purchaseOrder);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    purchaseOrder: PurchaseOrder,
    status: PurchaseOrderStatus,
  ): Promise<PurchaseOrder> {
    const moved = await this.repository.change(purchaseOrder.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PurchaseOrderDraft): Promise<PurchaseOrder> {
    const purchaseOrder = await this.repository.create(draft);
    this.refresh();
    return purchaseOrder;
  }

  async change(
    id: string,
    changes: Partial<PurchaseOrderDraft>,
  ): Promise<PurchaseOrder> {
    const purchaseOrder = await this.repository.change(id, changes);
    this.refresh();
    return purchaseOrder;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `offer-a-substitute`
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
        kind: `fulfilment/backorders/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
