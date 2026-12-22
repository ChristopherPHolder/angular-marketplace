import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { Reports } from '@marketplace/core/reporting/data-access';
import {
  BreakdownPart,
  DateRange,
  MetricReport,
} from '@marketplace/core/reporting/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';

/** The numbers this is about, the most telling one first. */
export const CONVERSION_METRICS = [
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'bag-adds', label: 'Put in a bag', unit: 'number' },
  { name: 'conversion', label: 'Orders per 100 views', unit: 'number' },
] as const;

/** How many visitors buy. */
@Service()
export class ConversionStore {
  private readonly metricsLoader = inject(MetricLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(MetricRepository);
  private readonly reports = inject(Reports);
  private readonly traffic = inject(TrafficStore);
  private readonly version = signal(0);

  /** Numbers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    return this.metricsLoader.list(() => {
      this.version();
      const asked = request();
      return asked && { ...asked };
    });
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
    this.traffic.refresh();
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /** One number, day by day. Call it where `inject()` works. */
  report(
    name: string,
    range: () => DateRange,
  ): ResourceRef<MetricReport | undefined> {
    return this.reports.metric(name, range);
  }

  /** The first number, split by step. */
  parts(
    range: () => DateRange,
  ): ResourceRef<readonly BreakdownPart[] | undefined> {
    return this.reports.breakdown('orders', 'step', range);
  }
}
