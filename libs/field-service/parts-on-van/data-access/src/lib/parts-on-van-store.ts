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
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import {
  StockItem,
  StockItemDraft,
  StockItemStatus,
  nextStockItemStatuses,
} from '@marketplace/entities/stock-item/model';
import { VehicleLoader } from '@marketplace/entities/vehicle/data-access';
import { Vehicle } from '@marketplace/entities/vehicle/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<StockItemStatus>[] = [
  { value: 'available', label: 'Make available' },
  { value: 'checking', label: 'Check it' },
  { value: 'blocked', label: 'Block', isFinal: true },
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

/** What each van carries. */
@Service()
export class PartsOnVanStore {
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly vehiclesLoader = inject(VehicleLoader);
  private readonly repository = inject(StockItemRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Stock, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    const found = this.stockItemsLoader.list(request);
    return reloadOn(found, this.version);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  vehicles(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Vehicle> | undefined> {
    return this.vehiclesLoader.list(request);
  }

  vehicle(id: () => string | undefined): ResourceRef<Vehicle | undefined> {
    return this.vehiclesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `restock-a-van`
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
        kind: `field-service/parts-on-van/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
