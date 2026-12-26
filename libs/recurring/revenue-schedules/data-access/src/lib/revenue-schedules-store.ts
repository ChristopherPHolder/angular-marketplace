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
import { SubscriptionLoader } from '@marketplace/entities/subscription/data-access';

/** When prepaid money counts as revenue. */
@Service()
export class RevenueSchedulesStore extends KindStore<
  LedgerEntry,
  LedgerEntryDraft
> {
  protected readonly domain = 'recurring/revenue-schedules';
  protected readonly loader = inject(LedgerEntryLoader);
  protected readonly repository = inject(LedgerEntryRepository);
  protected override readonly moves = ['posted', 'cancelled'] as const;
  readonly subscriptions = moreOf(SubscriptionLoader);
  readonly subscription = oneOf(SubscriptionLoader);
}
