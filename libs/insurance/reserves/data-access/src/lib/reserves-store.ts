import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

/** Finds what the reserves of a page show. */
@Service()
export class ReservesStore {
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly claimsLoader = inject(ClaimLoader);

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

  claims(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(request);
  }

  claim(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }
}
