import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Project } from '@marketplace/entities/project/model';
import { ProjectRepository } from './project-repository';

/** Loads projects for a page, and follows what is asked for. */
@Service()
export class ProjectLoader extends KindLoader<Project> {
  protected readonly repository = inject(ProjectRepository);
}
