import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';

/** Finds what the import taxes of a page show. */
@Service()
export class ImportTaxesStore {
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly marketsLoader = inject(MarketLoader);

  ledgerEntries(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerEntry> | undefined> {
    return this.ledgerEntriesLoader.list(request);
  }

  ledgerEntry(
    id: () => string | undefined,
  ): ResourceRef<LedgerEntry | undefined> {
    return this.ledgerEntriesLoader.one(id);
  }

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingPlace(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }
}
