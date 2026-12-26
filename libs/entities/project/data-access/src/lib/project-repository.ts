import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Project,
  ProjectDraft,
  PROJECT_KIND,
} from '@marketplace/entities/project/model';

/** The projects of the current market, from our own backend. */
@Service()
export class ProjectRepository extends KindRepository<Project, ProjectDraft> {
  readonly kind = PROJECT_KIND;
}
