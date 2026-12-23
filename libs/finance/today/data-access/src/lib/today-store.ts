import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { BankTransactionLoader } from '@marketplace/entities/bank-transaction/data-access';
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import {
  LedgerEntryLoader,
  LedgerEntryRepository,
} from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
} from '@marketplace/entities/ledger-entry/model';

/** The money of the company at a glance. */
@Service()
export class TodayStore {
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly bankTransactionsLoader = inject(BankTransactionLoader);
  private readonly repository = inject(LedgerEntryRepository);
  private readonly version = signal(0);

  /** Entries, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerEntry> | undefined> {
    const found = this.ledgerEntriesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<LedgerEntry | undefined> {
    return this.ledgerEntriesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: LedgerEntryDraft): Promise<LedgerEntry> {
    const ledgerEntry = await this.repository.create(draft);
    this.refresh();
    return ledgerEntry;
  }

  async change(
    id: string,
    changes: Partial<LedgerEntryDraft>,
  ): Promise<LedgerEntry> {
    const ledgerEntry = await this.repository.change(id, changes);
    this.refresh();
    return ledgerEntry;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  bankTransactions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BankTransaction> | undefined> {
    return this.bankTransactionsLoader.list(request);
  }

  bankTransaction(
    id: () => string | undefined,
  ): ResourceRef<BankTransaction | undefined> {
    return this.bankTransactionsLoader.one(id);
  }
}
