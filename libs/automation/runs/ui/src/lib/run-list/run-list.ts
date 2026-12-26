import { Component, computed, input } from '@angular/core';
import { triggerOf } from '@marketplace/automation/workflows/util';
import { choiceIn } from '@marketplace/core/kinds/util';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  currentRunStep,
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
} from '@marketplace/entities/workflow-run/model';

/** Runs, one below the other: what it was about, why it started, and where it is. */
@Component({
  selector: 'automation-run-list',
  imports: [Badge, MarketLink, TextPipe, TimePipe],
  templateUrl: './run-list.html',
  styleUrl: './run-list.scss',
})
export class RunList {
  readonly runs = input.required<readonly WorkflowRun[]>();

  protected readonly rows = computed(() =>
    this.runs().map((run) => ({
      run,
      status: choiceIn(WORKFLOW_RUN_STATUSES, run.status),
      startedBy: triggerOf(run.startedBy)?.label ?? run.startedBy,
      // Where it stopped is what somebody has to look at.
      at:
        run.status === 'done' || run.status === 'stopped'
          ? undefined
          : currentRunStep(run)?.name,
    })),
  );
}
