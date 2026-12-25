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
import { BankTransactionLoader } from '@marketplace/entities/bank-transaction/data-access';

/** The money of the company at a glance. */
@Service()
export class TodayStore extends KindStore<LedgerEntry, LedgerEntryDraft> {
  protected readonly domain = 'finance/today';
  protected readonly loader = inject(LedgerEntryLoader);
  protected readonly repository = inject(LedgerEntryRepository);
  readonly bankTransactions = moreOf(BankTransactionLoader);
  readonly bankTransaction = oneOf(BankTransactionLoader);
}
