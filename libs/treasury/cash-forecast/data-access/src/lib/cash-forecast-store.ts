import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';

/** What will come in and go out. */
@Service()
export class CashForecastStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'treasury/cash-forecast';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['offered', 'retired'] as const;
  readonly ledgerEntries = moreOf(LedgerEntryLoader);
  readonly ledgerEntry = oneOf(LedgerEntryLoader);
}
