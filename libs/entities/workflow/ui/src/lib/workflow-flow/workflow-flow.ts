import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  WORKFLOW_STATUSES,
  Workflow,
  nextWorkflowStatuses,
} from '@marketplace/entities/workflow/model';

/** Every status one workflow can have, where it is now and what may come next. */
@Component({
  selector: 'entity-workflow-flow',
  imports: [TextPipe],
  templateUrl: './workflow-flow.html',
  styleUrl: './workflow-flow.scss',
})
export class WorkflowFlow {
  readonly workflow = input.required<Workflow>();

  protected readonly looking = linkedSignal(() => this.workflow().status);
  protected readonly steps = computed(() => {
    const next = nextWorkflowStatuses(this.workflow());
    return WORKFLOW_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.workflow().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextWorkflowStatuses({
      ...this.workflow(),
      status: this.looking(),
    });
    return WORKFLOW_STATUSES.filter(({ value }) => next.includes(value));
  });
}
