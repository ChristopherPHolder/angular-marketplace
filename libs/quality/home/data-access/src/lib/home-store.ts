import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { IncidentLoader } from '@marketplace/entities/incident/data-access';

/** Problems found in goods and how they are handled. */
@Service()
export class HomeStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'quality/home';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done', 'cancelled'] as const;
  readonly incidents = moreOf(IncidentLoader);
  readonly incident = oneOf(IncidentLoader);
}
