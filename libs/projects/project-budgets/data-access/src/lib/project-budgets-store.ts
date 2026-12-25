import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** What a project may spend, and what it has. */
@Service()
export class ProjectBudgetsStore extends KindStore<Budget, BudgetDraft> {
  protected readonly domain = 'projects/project-budgets';
  protected readonly loader = inject(BudgetLoader);
  protected readonly repository = inject(BudgetRepository);
  protected override readonly moves = ['active', 'closed', 'archived'] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
