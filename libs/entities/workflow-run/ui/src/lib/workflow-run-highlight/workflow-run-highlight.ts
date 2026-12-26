import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  WorkflowRun,
  currentRunStep,
} from '@marketplace/entities/workflow-run/model';

/** What people look for in a run. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-workflow-run-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './workflow-run-highlight.html',
})
export class WorkflowRunHighlight {
  readonly workflowRun = input.required<WorkflowRun>();

  protected readonly step = computed(() => currentRunStep(this.workflowRun()));
}
