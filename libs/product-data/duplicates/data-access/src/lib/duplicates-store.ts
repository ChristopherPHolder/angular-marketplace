import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
import { ItemsStore } from '@marketplace/product-data/items/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ItemStatus>[] = [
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

/** The same thing twice. */
@Service()
export class DuplicatesStore {
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(ItemRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly itemsStore = inject(ItemsStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.itemsStore.refresh();
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `merge-items`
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
        kind: `product-data/duplicates/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/product-data/duplicates/${page}`;
  }
}
