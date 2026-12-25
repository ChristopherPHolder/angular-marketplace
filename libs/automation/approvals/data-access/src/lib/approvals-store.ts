import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Who has to say yes. */
@Service()
export class ApprovalsStore extends KindStore<Workflow, WorkflowDraft> {
  protected readonly domain = 'automation/approvals';
  protected readonly loader = inject(WorkflowLoader);
  protected readonly repository = inject(WorkflowRepository);
  protected override readonly moves = ['on', 'paused'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
