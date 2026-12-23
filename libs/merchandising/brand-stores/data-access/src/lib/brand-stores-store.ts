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
import { CollectionLoader } from '@marketplace/entities/collection/data-access';
import { Collection } from '@marketplace/entities/collection/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import {
  Company,
  CompanyDraft,
  CompanyStatus,
  nextCompanyStatuses,
} from '@marketplace/entities/company/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CompanyStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'ended', label: 'End it', isFinal: true },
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

/** A corner of the market that belongs to one brand. */
@Service()
export class BrandStoresStore {
  private readonly companiesLoader = inject(CompanyLoader);
  private readonly collectionsLoader = inject(CollectionLoader);
  private readonly repository = inject(CompanyRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** What can be done with this one now. */
  steps(company: Company): readonly NextStep<CompanyStatus>[] {
    const next = nextCompanyStatuses(company);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(company: Company, status: CompanyStatus): Promise<Company> {
    const moved = await this.repository.change(company.id, { status });
    this.refresh();
    return moved;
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  collections(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Collection> | undefined> {
    return this.collectionsLoader.list(request);
  }

  collection(
    id: () => string | undefined,
  ): ResourceRef<Collection | undefined> {
    return this.collectionsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `open-a-brand-store`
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
        kind: `merchandising/brand-stores/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
