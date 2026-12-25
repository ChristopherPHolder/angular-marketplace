import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** What to do for customers today. */
@Service()
export class TodayStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'customers/today';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
