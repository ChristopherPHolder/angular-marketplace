import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

import { WorkflowRunBoard } from '../workflow-run-board/workflow-run-board';
import { WorkflowRunMonth } from '../workflow-run-month/workflow-run-month';
import { WorkflowRunTimeline } from '../workflow-run-timeline/workflow-run-timeline';
import { WorkflowRunComparison } from '../workflow-run-comparison/workflow-run-comparison';
import { WorkflowRunBreakdown } from '../workflow-run-breakdown/workflow-run-breakdown';
import { WorkflowRunFigures } from '../workflow-run-figures/workflow-run-figures';
import { WorkflowRunListSheet } from '../workflow-run-list-sheet/workflow-run-list-sheet';
import { WorkflowRunBulk } from '../workflow-run-bulk/workflow-run-bulk';

/** The runs of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-workflow-run-ways',
  imports: [
    TextPipe,
    WorkflowRunBoard,
    WorkflowRunBreakdown,
    WorkflowRunBulk,
    WorkflowRunComparison,
    WorkflowRunFigures,
    WorkflowRunListSheet,
    WorkflowRunMonth,
    WorkflowRunTimeline,
  ],
  templateUrl: './workflow-run-ways.html',
  styleUrl: './workflow-run-ways.scss',
})
export class WorkflowRunWays {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: WorkflowRun['status'];
  }>();

  protected readonly way = signal('list');
}
