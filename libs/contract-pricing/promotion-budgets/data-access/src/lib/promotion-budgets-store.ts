import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';

/** Money set aside for discounts and promotions. */
@Service()
export class PromotionBudgetsStore extends KindStore<Budget, BudgetDraft> {
  protected readonly domain = 'contract-pricing/promotion-budgets';
  protected readonly loader = inject(BudgetLoader);
  protected readonly repository = inject(BudgetRepository);
  protected override readonly moves = ['active', 'closed'] as const;
  readonly promotions = moreOf(PromotionLoader);
  readonly promotion = oneOf(PromotionLoader);
}
