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
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Taking good sellers to more markets. */
@Service()
export class ExpansionStore {
  private readonly marketsLoader = inject(MarketLoader);
  private readonly sellersLoader = inject(SellerLoader);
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

  sellers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    return this.sellersLoader.list(request);
  }

  seller(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `invite-a-seller-to-a-market`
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
        kind: `seller-relations/expansion/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
