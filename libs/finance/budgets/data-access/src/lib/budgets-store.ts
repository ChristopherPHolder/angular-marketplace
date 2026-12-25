import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';

/** How much may be spent, and how much is gone. */
@Service()
export class BudgetsStore extends KindStore<Budget, BudgetDraft> {
  protected readonly domain = 'finance/budgets';
  protected readonly loader = inject(BudgetLoader);
  protected readonly repository = inject(BudgetRepository);
  protected override readonly moves = ['active', 'closed', 'archived'] as const;
}
