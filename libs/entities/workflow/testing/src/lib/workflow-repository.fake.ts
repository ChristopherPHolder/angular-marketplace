import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { WorkflowRepository } from '@marketplace/entities/workflow/data-access';
import {
  Workflow,
  WorkflowDraft,
  WORKFLOW_KIND,
} from '@marketplace/entities/workflow/model';
import { workflowMother } from './workflow.mother';

/** Keeps workflows in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class WorkflowRepositoryFake extends KindRepositoryFake<
  Workflow,
  WorkflowDraft
> {
  readonly kind = WORKFLOW_KIND;
  protected readonly mother = workflowMother;
}

export function provideWorkflowRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    WorkflowRepositoryFake,
    { provide: WorkflowRepository, useExisting: WorkflowRepositoryFake },
  ]);
}
