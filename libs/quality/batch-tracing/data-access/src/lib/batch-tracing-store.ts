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
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';
import {
  StockMovementLoader,
  StockMovementRepository,
} from '@marketplace/entities/stock-movement/data-access';
import {
  StockMovement,
  StockMovementDraft,
  StockMovementStatus,
  nextStockMovementStatuses,
} from '@marketplace/entities/stock-movement/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<StockMovementStatus>[] = [
  { value: 'done', label: 'Mark as done' },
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

/** Where each batch came from and went. */
@Service()
export class BatchTracingStore {
  private readonly stockMovementsLoader = inject(StockMovementLoader);
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(StockMovementRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Stock movements, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockMovement> | undefined> {
    const found = this.stockMovementsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<StockMovement | undefined> {
    return this.stockMovementsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    stockMovement: StockMovement,
  ): readonly NextStep<StockMovementStatus>[] {
    const next = nextStockMovementStatuses(stockMovement);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    stockMovement: StockMovement,
    status: StockMovementStatus,
  ): Promise<StockMovement> {
    const moved = await this.repository.change(stockMovement.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: StockMovementDraft): Promise<StockMovement> {
    const stockMovement = await this.repository.create(draft);
    this.refresh();
    return stockMovement;
  }

  async change(
    id: string,
    changes: Partial<StockMovementDraft>,
  ): Promise<StockMovement> {
    const stockMovement = await this.repository.change(id, changes);
    this.refresh();
    return stockMovement;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `register-a-batch`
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
        kind: `quality/batch-tracing/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
