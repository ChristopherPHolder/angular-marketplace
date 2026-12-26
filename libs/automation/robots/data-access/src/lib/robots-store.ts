import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';

/** Assistants that answer and sort for you. */
@Service()
export class RobotsStore extends KindStore<Workflow, WorkflowDraft> {
  protected readonly domain = 'automation/robots';
  protected readonly loader = inject(WorkflowLoader);
  protected readonly repository = inject(WorkflowRepository);
  protected override readonly moves = ['on', 'paused'] as const;
}
