import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
  workflowRunOption,
} from '@marketplace/entities/workflow-run/model';

/** Where it stands, in a word and a color: running, waiting, done, failed, stopped. */
@Component({
  selector: 'entity-workflow-run-label',
  imports: [Badge, TextPipe],
  templateUrl: './workflow-run-label.html',
  styleUrl: './workflow-run-label.scss',
})
export class WorkflowRunLabel {
  readonly workflowRun = input.required<WorkflowRun>();

  protected readonly status = computed(() =>
    workflowRunOption(WORKFLOW_RUN_STATUSES, this.workflowRun().status),
  );
}
