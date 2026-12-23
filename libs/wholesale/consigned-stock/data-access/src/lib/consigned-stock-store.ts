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
import { CompanyLoader } from '@marketplace/entities/company/data-access';
import { Company } from '@marketplace/entities/company/model';
import {
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import {
  Consignment,
  ConsignmentDraft,
  ConsignmentStatus,
  nextConsignmentStatuses,
} from '@marketplace/entities/consignment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ConsignmentStatus>[] = [
  { value: 'accepted', label: 'Accept' },
  { value: 'listed', label: 'Put it in a sale' },
  { value: 'returned', label: 'Send it back' },
  { value: 'sold', label: 'Mark as sold' },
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

/** Goods that sit with dealers but are still ours. */
@Service()
export class ConsignedStockStore {
  private readonly consignmentsLoader = inject(ConsignmentLoader);
  private readonly companiesLoader = inject(CompanyLoader);
  private readonly repository = inject(ConsignmentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Consignments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Consignment> | undefined> {
    const found = this.consignmentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Consignment | undefined> {
    return this.consignmentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'offered' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(consignment: Consignment): readonly NextStep<ConsignmentStatus>[] {
    const next = nextConsignmentStatuses(consignment);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    consignment: Consignment,
    status: ConsignmentStatus,
  ): Promise<Consignment> {
    const moved = await this.repository.change(consignment.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ConsignmentDraft): Promise<Consignment> {
    const consignment = await this.repository.create(draft);
    this.refresh();
    return consignment;
  }

  async change(
    id: string,
    changes: Partial<ConsignmentDraft>,
  ): Promise<Consignment> {
    const consignment = await this.repository.change(id, changes);
    this.refresh();
    return consignment;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  companies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Company> | undefined> {
    return this.companiesLoader.list(request);
  }

  company(id: () => string | undefined): ResourceRef<Company | undefined> {
    return this.companiesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `place-consigned-stock`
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
        kind: `wholesale/consigned-stock/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
