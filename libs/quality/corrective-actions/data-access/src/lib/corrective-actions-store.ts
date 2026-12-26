import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { IncidentLoader } from '@marketplace/entities/incident/data-access';

/** Fixing the cause so it does not return. */
@Service()
export class CorrectiveActionsStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'quality/corrective-actions';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = [
    'doing',
    'waiting',
    'done',
    'cancelled',
  ] as const;
  readonly incidents = moreOf(IncidentLoader);
  readonly incident = oneOf(IncidentLoader);
}
