import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

import { WorkflowRunLabel } from '../workflow-run-label/workflow-run-label';
import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** One run on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-workflow-run-print-sheet',
  imports: [
    DatePipe,
    NumberPipe,
    TextPipe,
    WorkflowRunLabel,
    WorkflowRunTitlePipe,
  ],
  templateUrl: './workflow-run-print-sheet.html',
  styleUrl: './workflow-run-print-sheet.scss',
})
export class WorkflowRunPrintSheet {
  readonly workflowRun = input.required<WorkflowRun>();

  protected print(): void {
    globalThis.print?.();
  }
}
