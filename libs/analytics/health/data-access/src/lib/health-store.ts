import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { SalesStore } from '@marketplace/analytics/sales/data-access';
import { SupplyStore } from '@marketplace/analytics/supply/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Reports } from '@marketplace/core/reporting/data-access';
import { DateRange, MetricReport } from '@marketplace/core/reporting/util';
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';

/** The numbers this is about, the most telling one first. */
export const HEALTH_METRICS = [
  { name: 'visitors', label: 'Visitors', unit: 'number' },
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'new-listings', label: 'New listings', unit: 'number' },
  { name: 'open-claims', label: 'Open claims', unit: 'number' },
  { name: 'revenue', label: 'Revenue', unit: 'money' },
  { name: 'answer-time', label: 'Hours to answer', unit: 'number' },
] as const;

/** Whether a market is well. */
@Service()
export class HealthStore {
  private readonly metricsLoader = inject(MetricLoader);
  private readonly marketsLoader = inject(MarketLoader);
  private readonly repository = inject(MetricRepository);
  private readonly reports = inject(Reports);
  private readonly sales = inject(SalesStore);
  private readonly supply = inject(SupplyStore);
  private readonly version = signal(0);

  /** Numbers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    const found = this.metricsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }

  /** How many there are, such as `count({ id: …  })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: MetricDraft): Promise<Metric> {
    const metric = await this.repository.create(draft);
    this.refresh();
    return metric;
  }

  async change(id: string, changes: Partial<MetricDraft>): Promise<Metric> {
    const metric = await this.repository.change(id, changes);
    this.refresh();
    return metric;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.sales.refresh();
    this.supply.refresh();
  }

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingMarket(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }

  /** One number, day by day. Call it where `inject()` works. */
  report(
    name: string,
    range: () => DateRange,
  ): ResourceRef<MetricReport | undefined> {
    return this.reports.metric(name, range);
  }
}
