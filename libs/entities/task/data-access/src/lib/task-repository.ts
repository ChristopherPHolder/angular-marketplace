import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft, TASK_KIND } from '@marketplace/entities/task/model';

/** The tasks of the current market, from our own backend. */
@Service()
export class TaskRepository extends KindRepository<Task, TaskDraft> {
  readonly kind = TASK_KIND;
}
