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
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import { AudienceRulesStore } from '@marketplace/studio/audience-rules/data-access';
import { MarketsStore } from '@marketplace/studio/markets/data-access';

/** Trying two versions. */
@Service()
export class ExperimentsStore {
  private readonly marketsLoader = inject(MarketLoader);
  private readonly repository = inject(MarketRepository);
  private readonly api = inject(ApiClient);
  private readonly marketStore = inject(MarketStore);
  private readonly audienceRules = inject(AudienceRulesStore);
  private readonly marketsStore = inject(MarketsStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.audienceRules.refresh();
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
    return `markets/${market}/settings/studio/experiments/${page}`;
  }
}
