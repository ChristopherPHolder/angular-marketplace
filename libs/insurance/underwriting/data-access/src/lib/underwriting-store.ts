import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** Risks a person has to look at. */
@Service()
export class UnderwritingStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'insurance/underwriting';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done', 'cancelled'] as const;
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
