import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Workflow } from '@marketplace/entities/workflow/model';

import { WorkflowDetailPanel } from '../workflow-detail-panel/workflow-detail-panel';
import { WorkflowPrintSheet } from '../workflow-print-sheet/workflow-print-sheet';
import { WorkflowQuickEdit } from '../workflow-quick-edit/workflow-quick-edit';
import { WorkflowActivity } from '../workflow-activity/workflow-activity';
import { WorkflowFlow } from '../workflow-flow/workflow-flow';

/** More ways to look at one workflow. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-workflow-inspector',
  imports: [
    TextPipe,
    WorkflowActivity,
    WorkflowDetailPanel,
    WorkflowFlow,
    WorkflowPrintSheet,
    WorkflowQuickEdit,
  ],
  templateUrl: './workflow-inspector.html',
  styleUrl: './workflow-inspector.scss',
})
export class WorkflowInspector {
  readonly workflow = input.required<Workflow>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Workflow>>();

  protected readonly way = signal('');
}
