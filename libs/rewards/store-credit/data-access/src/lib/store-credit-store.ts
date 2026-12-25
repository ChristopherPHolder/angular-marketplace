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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Money held on account, to be spent here. */
@Service()
export class StoreCreditStore extends KindStore<LedgerEntry, LedgerEntryDraft> {
  protected readonly domain = 'rewards/store-credit';
  protected readonly loader = inject(LedgerEntryLoader);
  protected readonly repository = inject(LedgerEntryRepository);
  protected override readonly moves = ['posted', 'cancelled'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
