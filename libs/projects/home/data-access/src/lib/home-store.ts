import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Project, ProjectDraft } from '@marketplace/entities/project/model';
import {
  ProjectLoader,
  ProjectRepository,
} from '@marketplace/entities/project/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Every project, its state and its people. */
@Service()
export class HomeStore extends KindStore<Project, ProjectDraft> {
  protected readonly domain = 'projects/home';
  protected readonly loader = inject(ProjectLoader);
  protected readonly repository = inject(ProjectRepository);
  protected override readonly moves = [
    'running',
    'paused',
    'done',
    'cancelled',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
