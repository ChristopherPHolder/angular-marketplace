import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Promises to get back to somebody. */
@Service()
export class FollowUpsStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'customers/follow-ups';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  protected override readonly leavesTracesIn = [inject(TimelinesStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
