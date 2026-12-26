import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Budget,
  BudgetDraft,
  BUDGET_KIND,
} from '@marketplace/entities/budget/model';

/** The budgets of the current market, from our own backend. */
@Service()
export class BudgetRepository extends KindRepository<Budget, BudgetDraft> {
  readonly kind = BUDGET_KIND;
}
