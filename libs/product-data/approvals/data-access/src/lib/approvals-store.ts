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
  { value: 'approved', label: 'Approve' },
  { value: 'retired', label: 'Retire' },
];

/** A second look before it goes out. */
@Service()
export class ApprovalsStore {
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(ItemRepository);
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
}
