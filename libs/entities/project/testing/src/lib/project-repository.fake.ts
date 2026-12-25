import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ProjectRepository } from '@marketplace/entities/project/data-access';
import {
  Project,
  ProjectDraft,
  PROJECT_KIND,
} from '@marketplace/entities/project/model';
import { projectMother } from './project.mother';

/** Keeps projects in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ProjectRepositoryFake extends KindRepositoryFake<
  Project,
  ProjectDraft
> {
  readonly kind = PROJECT_KIND;
  protected readonly mother = projectMother;
}

export function provideProjectRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ProjectRepositoryFake,
    { provide: ProjectRepository, useExisting: ProjectRepositoryFake },
  ]);
}
