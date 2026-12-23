import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  LedgerAccountLoader,
  LedgerAccountRepository,
} from '@marketplace/entities/ledger-account/data-access';
import {
  LedgerAccount,
  LedgerAccountDraft,
  LedgerAccountStatus,
  nextLedgerAccountStatuses,
} from '@marketplace/entities/ledger-account/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<LedgerAccountStatus>[] = [
  { value: 'locked', label: 'Lock' },
  { value: 'closed', label: 'Close', isFinal: true },
  { value: 'open', label: 'Open again' },
];

/** The accounts money is booked on. */
@Service()
export class AccountsStore {
  private readonly ledgerAccountsLoader = inject(LedgerAccountLoader);
  private readonly repository = inject(LedgerAccountRepository);
  private readonly version = signal(0);

  /** Accounts in the books, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerAccount> | undefined> {
    const found = this.ledgerAccountsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<LedgerAccount | undefined> {
    return this.ledgerAccountsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    ledgerAccount: LedgerAccount,
  ): readonly NextStep<LedgerAccountStatus>[] {
    const next = nextLedgerAccountStatuses(ledgerAccount);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    ledgerAccount: LedgerAccount,
    status: LedgerAccountStatus,
  ): Promise<LedgerAccount> {
    const moved = await this.repository.change(ledgerAccount.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: LedgerAccountDraft): Promise<LedgerAccount> {
    const ledgerAccount = await this.repository.create(draft);
    this.refresh();
    return ledgerAccount;
  }

  async change(
    id: string,
    changes: Partial<LedgerAccountDraft>,
  ): Promise<LedgerAccount> {
    const ledgerAccount = await this.repository.change(id, changes);
    this.refresh();
    return ledgerAccount;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
