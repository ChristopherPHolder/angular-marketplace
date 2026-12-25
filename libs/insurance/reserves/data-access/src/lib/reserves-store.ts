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
import { ClaimLoader } from '@marketplace/entities/claim/data-access';

/** Money set aside for claims not yet paid. */
@Service()
export class ReservesStore extends KindStore<LedgerEntry, LedgerEntryDraft> {
  protected readonly domain = 'insurance/reserves';
  protected readonly loader = inject(LedgerEntryLoader);
  protected readonly repository = inject(LedgerEntryRepository);
  protected override readonly moves = ['posted', 'cancelled'] as const;
  readonly claims = moreOf(ClaimLoader);
  readonly claim = oneOf(ClaimLoader);
}
