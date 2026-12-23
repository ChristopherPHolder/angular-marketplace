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
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import {
  StockItem,
  StockItemDraft,
  StockItemStatus,
  nextStockItemStatuses,
} from '@marketplace/entities/stock-item/model';
import { StoragePlaceLoader } from '@marketplace/entities/storage-place/data-access';
import { StoragePlace } from '@marketplace/entities/storage-place/model';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<StockItemStatus>[] = [
  { value: 'blocked', label: 'Block', isFinal: true },
  { value: 'available', label: 'Make available' },
  { value: 'written-off', label: 'Write off' },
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

/** How much there is of everything. */
@Service()
export class StockStore {
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly storagePlacesLoader = inject(StoragePlaceLoader);
  private readonly repository = inject(StockItemRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly places = inject(PlacesStore);
  private readonly version = signal(0);

  /** Stock, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    const found = this.stockItemsLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('recall.started')();
    });
  }

  one(id: () => string | undefined): ResourceRef<StockItem | undefined> {
    return this.stockItemsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'available' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(stockItem: StockItem): readonly NextStep<StockItemStatus>[] {
    const next = nextStockItemStatuses(stockItem);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    stockItem: StockItem,
    status: StockItemStatus,
  ): Promise<StockItem> {
    const moved = await this.repository.change(stockItem.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: StockItemDraft): Promise<StockItem> {
    const stockItem = await this.repository.create(draft);
    this.refresh();
    return stockItem;
  }

  async change(
    id: string,
    changes: Partial<StockItemDraft>,
  ): Promise<StockItem> {
    const stockItem = await this.repository.change(id, changes);
    this.refresh();
    return stockItem;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.places.refresh();
  }

  storagePlaces(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StoragePlace> | undefined> {
    return this.storagePlacesLoader.list(request);
  }

  storagePlace(
    id: () => string | undefined,
  ): ResourceRef<StoragePlace | undefined> {
    return this.storagePlacesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `correct-the-stock`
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
        kind: `warehouse/stock/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
