import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
  nextWorkflowRunStatuses,
} from '@marketplace/entities/workflow-run/model';

/** Every status one run can have, where it is now and what may come next. */
@Component({
  selector: 'entity-workflow-run-flow',
  imports: [TextPipe],
  templateUrl: './workflow-run-flow.html',
  styleUrl: './workflow-run-flow.scss',
})
export class WorkflowRunFlow {
  readonly workflowRun = input.required<WorkflowRun>();

  protected readonly looking = linkedSignal(() => this.workflowRun().status);
  protected readonly steps = computed(() => {
    const next = nextWorkflowRunStatuses(this.workflowRun());
    return WORKFLOW_RUN_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.workflowRun().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextWorkflowRunStatuses({
      ...this.workflowRun(),
      status: this.looking(),
    });
    return WORKFLOW_RUN_STATUSES.filter(({ value }) => next.includes(value));
  });
}
