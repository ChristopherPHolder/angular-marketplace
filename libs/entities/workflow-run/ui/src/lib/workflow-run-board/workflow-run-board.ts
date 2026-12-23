import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
} from '@marketplace/entities/workflow-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** Runs in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-workflow-run-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-board.html',
  styleUrl: './workflow-run-board.scss',
})
export class WorkflowRunBoard {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    WORKFLOW_RUN_STATUSES.map((status) => {
      const all = this.workflowRuns().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.version ?? 0), 0),
      };
    }),
  );
}
