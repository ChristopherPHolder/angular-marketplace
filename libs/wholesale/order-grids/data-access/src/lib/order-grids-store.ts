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
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import {
  Item,
  ItemDraft,
  ItemStatus,
  nextItemStatuses,
} from '@marketplace/entities/item/model';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ItemStatus>[] = [
  { value: 'review', label: 'Send for review' },
  { value: 'approved', label: 'Approve' },
  { value: 'retired', label: 'Retire' },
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

/** Sizes and colours ordered side by side. */
@Service()
export class OrderGridsStore {
  private readonly itemsLoader = inject(ItemLoader);
  private readonly ordersLoader = inject(OrderLoader);
  private readonly repository = inject(ItemRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Items, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    const found = this.itemsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(item: Item): readonly NextStep<ItemStatus>[] {
    const next = nextItemStatuses(item);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(item: Item, status: ItemStatus): Promise<Item> {
    const moved = await this.repository.change(item.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ItemDraft): Promise<Item> {
    const item = await this.repository.create(draft);
    this.refresh();
    return item;
  }

  async change(id: string, changes: Partial<ItemDraft>): Promise<Item> {
    const item = await this.repository.change(id, changes);
    this.refresh();
    return item;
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
   * @param what the form, such as `build-an-order-grid`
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
        kind: `wholesale/order-grids/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
