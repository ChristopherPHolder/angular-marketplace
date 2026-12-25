import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** How much people and units may spend. */
@Service()
export class SpendingLimitsStore extends KindStore<Budget, BudgetDraft> {
  protected readonly domain = 'organization/spending-limits';
  protected readonly loader = inject(BudgetLoader);
  protected readonly repository = inject(BudgetRepository);
  protected override readonly moves = ['active', 'closed'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
