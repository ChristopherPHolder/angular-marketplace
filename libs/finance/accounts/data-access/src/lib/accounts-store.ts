import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  LedgerAccount,
  LedgerAccountDraft,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountLoader,
  LedgerAccountRepository,
} from '@marketplace/entities/ledger-account/data-access';

/** The accounts money is booked on. */
@Service()
export class AccountsStore extends KindStore<
  LedgerAccount,
  LedgerAccountDraft
> {
  protected readonly domain = 'finance/accounts';
  protected readonly loader = inject(LedgerAccountLoader);
  protected readonly repository = inject(LedgerAccountRepository);
  protected override readonly moves = ['locked', 'closed', 'open'] as const;
}
