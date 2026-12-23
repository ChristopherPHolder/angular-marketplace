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
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';
import {
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import {
  PriceList,
  PriceListDraft,
} from '@marketplace/entities/price-list/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Prices kept in more than one currency. */
@Service()
export class CurrenciesStore {
  private readonly priceListsLoader = inject(PriceListLoader);
  private readonly marketsLoader = inject(MarketLoader);
  private readonly repository = inject(PriceListRepository);
  private readonly api = inject(ApiClient);
  private readonly marketStore = inject(MarketStore);
  private readonly version = signal(0);

  /** Price lists, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<PriceList> | undefined> {
    const found = this.priceListsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<PriceList | undefined> {
    return this.priceListsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: PriceListDraft): Promise<PriceList> {
    const priceList = await this.repository.create(draft);
    this.refresh();
    return priceList;
  }

  async change(
    id: string,
    changes: Partial<PriceListDraft>,
  ): Promise<PriceList> {
    const priceList = await this.repository.change(id, changes);
    this.refresh();
    return priceList;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingMarket(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `add-a-currency-price-book`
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
        kind: `contract-pricing/currencies/${what}`,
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
    const { market } = this.marketStore.configuration();
    return `markets/${market}/settings/contract-pricing/currencies/${page}`;
  }
}
