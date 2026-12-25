import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Workflow } from '@marketplace/entities/workflow/model';
import { WorkflowRepository } from './workflow-repository';

/** Loads workflows for a page, and follows what is asked for. */
@Service()
export class WorkflowLoader extends KindLoader<Workflow> {
  protected readonly repository = inject(WorkflowRepository);
}
