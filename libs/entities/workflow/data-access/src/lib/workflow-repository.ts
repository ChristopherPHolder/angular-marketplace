import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Workflow,
  WorkflowDraft,
  WORKFLOW_KIND,
} from '@marketplace/entities/workflow/model';

/** The workflows of the current market, from our own backend. */
@Service()
export class WorkflowRepository extends KindRepository<
  Workflow,
  WorkflowDraft
> {
  readonly kind = WORKFLOW_KIND;
}
