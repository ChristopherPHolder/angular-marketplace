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
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** Tax owed where the goods arrive. */
@Service()
export class ImportTaxesStore extends KindStore<LedgerEntry, LedgerEntryDraft> {
  protected readonly domain = 'cross-border/import-taxes';
  protected readonly loader = inject(LedgerEntryLoader);
  protected readonly repository = inject(LedgerEntryRepository);
  protected override readonly moves = ['posted', 'cancelled'] as const;
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
