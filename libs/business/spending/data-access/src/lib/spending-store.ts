import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { Metric } from '@marketplace/entities/metric/model';

/** Where the money of a company goes. */
@Service()
export class SpendingStore {
  private readonly companiesLoader = inject(CompanyLoader);
  private readonly metricsLoader = inject(MetricLoader);
  private readonly repository = inject(CompanyRepository);
  private readonly costCenters = inject(CostCentersStore);
  private readonly version = signal(0);

  /** Companies, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Company> | undefined> {
    const found = this.companiesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Company | undefined> {
    return this.companiesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'prospect' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: CompanyDraft): Promise<Company> {
    const company = await this.repository.create(draft);
    this.refresh();
    return company;
  }

  async change(id: string, changes: Partial<CompanyDraft>): Promise<Company> {
    const company = await this.repository.change(id, changes);
    this.refresh();
    return company;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.costCenters.refresh();
  }

  metrics(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    return this.metricsLoader.list(request);
  }

  metric(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }
}
