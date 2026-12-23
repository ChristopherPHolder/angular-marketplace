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
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import {
  Contract,
  ContractDraft,
  ContractStatus,
  nextContractStatuses,
} from '@marketplace/entities/contract/model';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ContractStatus>[] = [
  { value: 'signed', label: 'Mark as signed' },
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

/** Money borrowed and on what terms. */
@Service()
export class LoansStore {
  private readonly contractsLoader = inject(ContractLoader);
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly repository = inject(ContractRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Contracts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Contract> | undefined> {
    const found = this.contractsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Contract | undefined> {
    return this.contractsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(contract: Contract): readonly NextStep<ContractStatus>[] {
    const next = nextContractStatuses(contract);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(contract: Contract, status: ContractStatus): Promise<Contract> {
    const moved = await this.repository.change(contract.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ContractDraft): Promise<Contract> {
    const contract = await this.repository.create(draft);
    this.refresh();
    return contract;
  }

  async change(id: string, changes: Partial<ContractDraft>): Promise<Contract> {
    const contract = await this.repository.change(id, changes);
    this.refresh();
    return contract;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  ledgerEntries(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerEntry> | undefined> {
    return this.ledgerEntriesLoader.list(request);
  }

  ledgerEntry(
    id: () => string | undefined,
  ): ResourceRef<LedgerEntry | undefined> {
    return this.ledgerEntriesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `draw-on-a-facility`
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
        kind: `treasury/loans/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
