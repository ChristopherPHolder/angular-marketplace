import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { LedgerAccount } from '@marketplace/entities/ledger-account/model';
import { LedgerAccountRepository } from './ledger-account-repository';

/** Loads accounts in the books for a page, and follows what is asked for. */
@Service()
export class LedgerAccountLoader extends KindLoader<LedgerAccount> {
  protected readonly repository = inject(LedgerAccountRepository);
}
