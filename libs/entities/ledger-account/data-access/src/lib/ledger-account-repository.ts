import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  LedgerAccount,
  LedgerAccountDraft,
  LEDGER_ACCOUNT_KIND,
} from '@marketplace/entities/ledger-account/model';

/** The accounts in the books of the current market, from our own backend. */
@Service()
export class LedgerAccountRepository extends KindRepository<
  LedgerAccount,
  LedgerAccountDraft
> {
  readonly kind = LEDGER_ACCOUNT_KIND;
}
