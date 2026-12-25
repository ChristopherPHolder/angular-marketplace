import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
  LEDGER_ENTRY_KIND,
} from '@marketplace/entities/ledger-entry/model';

/** The entries of the current market, from our own backend. */
@Service()
export class LedgerEntryRepository extends KindRepository<
  LedgerEntry,
  LedgerEntryDraft
> {
  readonly kind = LEDGER_ENTRY_KIND;
}
