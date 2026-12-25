import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** Tasks in columns, so everybody sees what is next. */
@Service()
export class BoardsStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'projects/boards';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = [
    'doing',
    'waiting',
    'done',
    'cancelled',
  ] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
