import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
} from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryLoader,
  LedgerEntryRepository,
} from '@marketplace/entities/ledger-entry/data-access';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';
import { LedgerAccountLoader } from '@marketplace/entities/ledger-account/data-access';

/** Every entry in the books. */
@Service()
export class LedgerStore extends KindStore<LedgerEntry, LedgerEntryDraft> {
  protected readonly domain = 'finance/ledger';
  protected readonly loader = inject(LedgerEntryLoader);
  protected readonly repository = inject(LedgerEntryRepository);
  protected override readonly moves = ['posted', 'cancelled'] as const;
  protected override readonly hears = ['till.closed'];
  protected override readonly leavesTracesIn = [inject(AccountsStore)];
  readonly ledgerAccounts = moreOf(LedgerAccountLoader);
  readonly ledgerAccount = oneOf(LedgerAccountLoader);
}
