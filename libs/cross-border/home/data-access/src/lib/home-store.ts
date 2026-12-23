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
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import {
  Market,
  MarketDraft,
  MarketStatus,
  nextMarketStatuses,
} from '@marketplace/entities/market/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MarketStatus>[] = [
  { value: 'live', label: 'Put it online' },
  { value: 'maintenance', label: 'Close for repairs' },
  { value: 'closed', label: 'Close', isFinal: true },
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

/** The countries we sell into, and how each is doing. */
@Service()
export class HomeStore {
  private readonly marketsLoader = inject(MarketLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(MarketRepository);
  private readonly api = inject(ApiClient);
  private readonly marketStore = inject(MarketStore);
  private readonly version = signal(0);

  /** Markets, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    const found = this.marketsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(tradingMarket: Market): readonly NextStep<MarketStatus>[] {
    const next = nextMarketStatuses(tradingMarket);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(tradingMarket: Market, status: MarketStatus): Promise<Market> {
    const moved = await this.repository.change(tradingMarket.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: MarketDraft): Promise<Market> {
    const tradingMarket = await this.repository.create(draft);
    this.refresh();
    return tradingMarket;
  }

  async change(id: string, changes: Partial<MarketDraft>): Promise<Market> {
    const tradingMarket = await this.repository.change(id, changes);
    this.refresh();
    return tradingMarket;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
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

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `open-a-destination`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.marketStore.configuration().market}/requests`,
      {
        kind: `cross-border/home/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
