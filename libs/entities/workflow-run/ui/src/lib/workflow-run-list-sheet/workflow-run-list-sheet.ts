import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** All runs as one table for paper, with sums below. */
@Component({
  selector: 'entity-workflow-run-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-list-sheet.html',
  styleUrl: './workflow-run-list-sheet.scss',
})
export class WorkflowRunListSheet {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.workflowRuns();
    return {
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
      depth: all.reduce((total, one) => total + (one.depth ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
