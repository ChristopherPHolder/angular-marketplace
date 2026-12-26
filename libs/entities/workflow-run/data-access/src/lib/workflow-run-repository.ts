import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  WorkflowRun,
  WorkflowRunDraft,
  WORKFLOW_RUN_KIND,
} from '@marketplace/entities/workflow-run/model';

/** The runs of the current market, from our own backend. */
@Service()
export class WorkflowRunRepository extends KindRepository<
  WorkflowRun,
  WorkflowRunDraft
> {
  readonly kind = WORKFLOW_RUN_KIND;
}
