import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import { LedgerEntryRepository } from './ledger-entry-repository';

/** Loads entries for a page, and follows what is asked for. */
@Service()
export class LedgerEntryLoader extends KindLoader<LedgerEntry> {
  protected readonly repository = inject(LedgerEntryRepository);
}
