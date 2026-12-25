import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { WorkflowRunRepository } from './workflow-run-repository';

/** Loads runs for a page, and follows what is asked for. */
@Service()
export class WorkflowRunLoader extends KindLoader<WorkflowRun> {
  protected readonly repository = inject(WorkflowRunRepository);
}
