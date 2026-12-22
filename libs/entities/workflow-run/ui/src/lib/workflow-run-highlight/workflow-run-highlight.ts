import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  WorkflowRun,
  currentRunStep,
} from '@marketplace/entities/workflow-run/model';

/** What people look for in a run. Every larger view has it in it. */
@Component({
  selector: 'entity-workflow-run-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './workflow-run-highlight.html',
  styleUrl: './workflow-run-highlight.scss',
})
export class WorkflowRunHighlight {
  readonly workflowRun = input.required<WorkflowRun>();

  protected readonly step = computed(() => currentRunStep(this.workflowRun()));
}
