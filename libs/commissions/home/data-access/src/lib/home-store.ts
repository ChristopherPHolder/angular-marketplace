import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';

/** What the marketplace earns on each sale. */
@Service()
export class HomeStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'commissions/home';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  protected override readonly moves = ['testing', 'live', 'off'] as const;
  readonly ledgerEntries = moreOf(LedgerEntryLoader);
  readonly ledgerEntry = oneOf(LedgerEntryLoader);
}
