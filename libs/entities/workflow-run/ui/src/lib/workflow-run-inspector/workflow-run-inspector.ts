import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

import { WorkflowRunDetailPanel } from '../workflow-run-detail-panel/workflow-run-detail-panel';
import { WorkflowRunPrintSheet } from '../workflow-run-print-sheet/workflow-run-print-sheet';
import { WorkflowRunQuickEdit } from '../workflow-run-quick-edit/workflow-run-quick-edit';
import { WorkflowRunActivity } from '../workflow-run-activity/workflow-run-activity';
import { WorkflowRunFlow } from '../workflow-run-flow/workflow-run-flow';

/** More ways to look at one run. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-workflow-run-inspector',
  imports: [
    TextPipe,
    WorkflowRunActivity,
    WorkflowRunDetailPanel,
    WorkflowRunFlow,
    WorkflowRunPrintSheet,
    WorkflowRunQuickEdit,
  ],
  templateUrl: './workflow-run-inspector.html',
  styleUrl: './workflow-run-inspector.scss',
})
export class WorkflowRunInspector {
  readonly workflowRun = input.required<WorkflowRun>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<WorkflowRun>>();

  protected readonly way = signal('');
}
