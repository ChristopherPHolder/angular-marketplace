import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';

/** What runs on its own, and what it saves. */
@Service()
export class HomeStore extends KindStore<Workflow, WorkflowDraft> {
  protected readonly domain = 'automation/home';
  protected readonly loader = inject(WorkflowLoader);
  protected readonly repository = inject(WorkflowRepository);
}
