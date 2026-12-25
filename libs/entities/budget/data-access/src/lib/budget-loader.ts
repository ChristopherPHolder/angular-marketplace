import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Budget } from '@marketplace/entities/budget/model';
import { BudgetRepository } from './budget-repository';

/** Loads budgets for a page, and follows what is asked for. */
@Service()
export class BudgetLoader extends KindLoader<Budget> {
  protected readonly repository = inject(BudgetRepository);
}
