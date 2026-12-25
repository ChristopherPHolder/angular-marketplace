import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';

/** Rules as rows, that anybody can read. */
@Service()
export class DecisionTablesStore extends KindStore<Workflow, WorkflowDraft> {
  protected readonly domain = 'automation/decision-tables';
  protected readonly loader = inject(WorkflowLoader);
  protected readonly repository = inject(WorkflowRepository);
}
