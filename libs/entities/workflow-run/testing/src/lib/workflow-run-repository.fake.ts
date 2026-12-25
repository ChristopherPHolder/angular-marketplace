import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { WorkflowRunRepository } from '@marketplace/entities/workflow-run/data-access';
import {
  WorkflowRun,
  WorkflowRunDraft,
  WORKFLOW_RUN_KIND,
} from '@marketplace/entities/workflow-run/model';
import { workflowRunMother } from './workflow-run.mother';

/** Keeps runs in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class WorkflowRunRepositoryFake extends KindRepositoryFake<
  WorkflowRun,
  WorkflowRunDraft
> {
  readonly kind = WORKFLOW_RUN_KIND;
  protected readonly mother = workflowRunMother;
}

export function provideWorkflowRunRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    WorkflowRunRepositoryFake,
    { provide: WorkflowRunRepository, useExisting: WorkflowRunRepositoryFake },
  ]);
}
