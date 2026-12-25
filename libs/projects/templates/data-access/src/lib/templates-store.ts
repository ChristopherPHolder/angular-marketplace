import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Project, ProjectDraft } from '@marketplace/entities/project/model';
import {
  ProjectLoader,
  ProjectRepository,
} from '@marketplace/entities/project/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Proven starting points for new work. */
@Service()
export class TemplatesStore extends KindStore<Project, ProjectDraft> {
  protected readonly domain = 'projects/templates';
  protected readonly loader = inject(ProjectLoader);
  protected readonly repository = inject(ProjectRepository);
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
