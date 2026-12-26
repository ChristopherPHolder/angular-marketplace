import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Setting things up at the customer. */
@Service()
export class InstallationJobsStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'field-service/installation-jobs';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = [
    'doing',
    'waiting',
    'done',
    'cancelled',
  ] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
