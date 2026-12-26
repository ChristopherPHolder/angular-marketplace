import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { TasksStore } from '@marketplace/staff/tasks/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Starting well in a new job. */
@Service()
export class FirstDaysStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'staff/first-days';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly leavesTracesIn = [inject(TasksStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
