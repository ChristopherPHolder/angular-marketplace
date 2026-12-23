import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import { LedgerAccountLoader } from '@marketplace/entities/ledger-account/data-access';
import { LedgerAccount } from '@marketplace/entities/ledger-account/model';
import {
  LedgerEntryLoader,
  LedgerEntryRepository,
} from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
  LedgerEntryStatus,
  nextLedgerEntryStatuses,
} from '@marketplace/entities/ledger-entry/model';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<LedgerEntryStatus>[] = [
  { value: 'posted', label: 'Post it' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Every entry in the books. */
@Service()
export class LedgerStore {
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly ledgerAccountsLoader = inject(LedgerAccountLoader);
  private readonly repository = inject(LedgerEntryRepository);
  private readonly notifications = inject(Notifications);
  private readonly accounts = inject(AccountsStore);
  private readonly version = signal(0);

  /** Entries, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerEntry> | undefined> {
    const found = this.ledgerEntriesLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('till.closed')();
    });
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

  /** What can be done with this one now. */
  steps(ledgerEntry: LedgerEntry): readonly NextStep<LedgerEntryStatus>[] {
    const next = nextLedgerEntryStatuses(ledgerEntry);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    ledgerEntry: LedgerEntry,
    status: LedgerEntryStatus,
  ): Promise<LedgerEntry> {
    const moved = await this.repository.change(ledgerEntry.id, { status });
    this.refresh();
    return moved;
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.accounts.refresh();
  }

  ledgerAccounts(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerAccount> | undefined> {
    return this.ledgerAccountsLoader.list(request);
  }

  ledgerAccount(
    id: () => string | undefined,
  ): ResourceRef<LedgerAccount | undefined> {
    return this.ledgerAccountsLoader.one(id);
  }
}
