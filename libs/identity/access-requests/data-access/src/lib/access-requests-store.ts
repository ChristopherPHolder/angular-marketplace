import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { RoleLoader } from '@marketplace/entities/role/data-access';

/** Asking for more rights. */
@Service()
export class AccessRequestsStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'identity/access-requests';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done', 'cancelled'] as const;
  readonly roles = moreOf(RoleLoader);
  readonly role = oneOf(RoleLoader);
}
