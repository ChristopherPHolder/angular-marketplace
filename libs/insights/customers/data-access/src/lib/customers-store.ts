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
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** The numbers this is about, the most telling one first. */
export const CUSTOMERS_METRICS = [
  { name: 'buyers', label: 'Buyers', unit: 'number' },
  { name: 'repeat-buyers', label: 'Came back', unit: 'number' },
] as const;

/** Who buys. */
@Service()
export class CustomersStore {
  private readonly metricsLoader = inject(MetricLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(MetricRepository);
  private readonly reports = inject(Reports);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /** One number, day by day. Call it where `inject()` works. */
  report(
    name: string,
    range: () => DateRange,
  ): ResourceRef<MetricReport | undefined> {
    return this.reports.metric(name, range);
  }

  /** The first number, split by country. */
  parts(
    range: () => DateRange,
  ): ResourceRef<readonly BreakdownPart[] | undefined> {
    return this.reports.breakdown('buyers', 'country', range);
  }
}
