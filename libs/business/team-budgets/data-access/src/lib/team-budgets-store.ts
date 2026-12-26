import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** What each team may spend. */
@Service()
export class TeamBudgetsStore extends KindStore<Budget, BudgetDraft> {
  protected readonly domain = 'business/team-budgets';
  protected readonly loader = inject(BudgetLoader);
  protected readonly repository = inject(BudgetRepository);
  protected override readonly moves = ['active', 'closed'] as const;
  protected override readonly leavesTracesIn = [inject(CostCentersStore)];
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
