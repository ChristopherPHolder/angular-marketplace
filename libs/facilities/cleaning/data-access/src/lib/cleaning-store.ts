import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Keeping rooms clean, round by round. */
@Service()
export class CleaningStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'facilities/cleaning';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done', 'cancelled'] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
