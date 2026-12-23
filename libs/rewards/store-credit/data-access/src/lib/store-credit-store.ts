import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** Finds what the store credit of a page show. */
@Service()
export class StoreCreditStore {
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly usersLoader = inject(UserLoader);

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

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
