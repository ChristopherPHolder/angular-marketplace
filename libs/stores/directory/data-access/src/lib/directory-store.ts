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
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import {
  Store,
  StoreDraft,
  StoreStatus,
  nextStoreStatuses,
} from '@marketplace/entities/store/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<StoreStatus>[] = [
  { value: 'on-a-break', label: 'Take a break' },
  { value: 'open', label: 'Open again' },
  { value: 'closed', label: 'Close', isFinal: true },
];

/** Your stores. */
@Service()
export class DirectoryStore {
  private readonly storesLoader = inject(StoreLoader);
  private readonly repository = inject(StoreRepository);
  private readonly version = signal(0);

  /** Stores, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Store> | undefined> {
    const found = this.storesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Store | undefined> {
    return this.storesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(shop: Store): readonly NextStep<StoreStatus>[] {
    const next = nextStoreStatuses(shop);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(shop: Store, status: StoreStatus): Promise<Store> {
    const moved = await this.repository.change(shop.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: StoreDraft): Promise<Store> {
    const shop = await this.repository.create(draft);
    this.refresh();
    return shop;
  }

  async change(id: string, changes: Partial<StoreDraft>): Promise<Store> {
    const shop = await this.repository.change(id, changes);
    this.refresh();
    return shop;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
